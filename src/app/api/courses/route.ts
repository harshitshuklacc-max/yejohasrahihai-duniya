import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { courses } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { uploadFile } from "@/lib/storage";

export async function GET() {
  const data = await db.select().from(courses).orderBy(desc(courses.createdAt));
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fd = await req.formData();
  let imageUrl = fd.get("imageUrl") as string || null;
  const file = fd.get("image") as File | null;
  if (file && file.size > 0) imageUrl = await uploadFile(file, "courses");
  const [course] = await db.insert(courses).values({
    name: fd.get("name") as string, description: fd.get("description") as string,
    category: fd.get("category") as string, duration: fd.get("duration") as string || null, imageUrl,
  }).returning();
  return NextResponse.json(course);
}

export async function PUT(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fd = await req.formData();
  const id = Number(fd.get("id"));
  let imageUrl = fd.get("imageUrl") as string || undefined;
  const file = fd.get("image") as File | null;
  if (file && file.size > 0) imageUrl = await uploadFile(file, "courses");
  await db.update(courses).set({
    name: fd.get("name") as string, description: fd.get("description") as string,
    category: fd.get("category") as string, duration: fd.get("duration") as string || null,
    ...(imageUrl ? { imageUrl } : {}),
  }).where(eq(courses.id, id));
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await db.delete(courses).where(eq(courses.id, id));
  return NextResponse.json({ success: true });
}
