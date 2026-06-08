import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { settings } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { uploadFile } from "@/lib/storage";

export async function GET() {
  const [s] = await db.select().from(settings).where(eq(settings.key, "site")).limit(1);
  return NextResponse.json(s?.value || {});
}

export async function PUT(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const fd = await req.formData();
  const [existing] = await db.select().from(settings).where(eq(settings.key, "site")).limit(1);
  const current = (existing?.value || {}) as Record<string, unknown>;
  const logoFile = fd.get("logo") as File | null;
  if (logoFile && logoFile.size > 0) current.logo = await uploadFile(logoFile, "logo");
  for (const key of ["phone", "whatsapp", "instagram", "tagline", "footerText"]) {
    const val = fd.get(key);
    if (val) current[key] = val;
  }
  if (existing) await db.update(settings).set({ value: current }).where(eq(settings.key, "site"));
  else await db.insert(settings).values({ key: "site", value: current });
  return NextResponse.json(current);
}
