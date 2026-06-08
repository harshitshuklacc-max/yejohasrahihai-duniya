import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { applications, notifications } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({
  studentName: z.string().min(1), parentName: z.string().min(1), mobile: z.string().min(10),
  whatsapp: z.string().min(10), email: z.string().email(), branchId: z.coerce.number(),
  courseId: z.coerce.number(), address: z.string().min(1), className: z.string().min(1), message: z.string().optional(),
});

export async function POST(req: Request) {
  const body = schema.parse(await req.json());
  await db.insert(applications).values({ ...body, status: "New" });
  await db.insert(notifications).values({ type: "application", title: "New Student Application Received", message: `${body.studentName} applied for admission` });
  return NextResponse.json({ success: true });
}

export async function GET(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const status = new URL(req.url).searchParams.get("status");
  const data = status
    ? await db.select().from(applications).where(eq(applications.status, status)).orderBy(desc(applications.createdAt))
    : await db.select().from(applications).orderBy(desc(applications.createdAt));
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, status } = await req.json();
  await db.update(applications).set({ status }).where(eq(applications.id, id));
  return NextResponse.json({ success: true });
}
