import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { gallery } from "@/lib/db/schema";
import { desc, eq, inArray } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { uploadFile, deleteFile } from "@/lib/storage";

export async function GET(req: Request) {
  const type = new URL(req.url).searchParams.get("type");
  const category = new URL(req.url).searchParams.get("category");
  let data = await db.select().from(gallery).orderBy(desc(gallery.createdAt));
  if (type) data = data.filter((g) => g.mediaType === type);
  if (category) data = data.filter((g) => g.category === category);
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fd = await req.formData();
  const files = fd.getAll("files") as File[];
  const category = (fd.get("category") as string) || "General";
  const title = (fd.get("title") as string) || "";
  const results = [];
  for (const file of files) {
    if (!file.size) continue;
    const isVideo = file.type.startsWith("video/");
    const url = await uploadFile(file, isVideo ? "videos" : "images");
    const [item] = await db.insert(gallery).values({
      fileName: file.name, fileUrl: url, mediaType: isVideo ? "video" : "image", category, title: title || file.name,
    }).returning();
    results.push(item);
  }
  return NextResponse.json(results);
}

export async function PUT(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, category, title } = await req.json();
  await db.update(gallery).set({ category, title }).where(eq(gallery.id, id));
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { ids } = await req.json();
  const idArr = Array.isArray(ids) ? ids : [ids];
  const items = await db.select().from(gallery).where(inArray(gallery.id, idArr));
  for (const item of items) { try { await deleteFile(item.fileUrl); } catch { /* */ } }
  await db.delete(gallery).where(inArray(gallery.id, idArr));
  return NextResponse.json({ success: true });
}
