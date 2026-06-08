import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquiries, notifications } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { z } from "zod";

const schema = z.object({ name: z.string().min(1), email: z.string().email(), phone: z.string().min(10), subject: z.string().min(1), message: z.string().min(1) });

export async function POST(req: Request) {
  const body = schema.parse(await req.json());
  await db.insert(inquiries).values(body);
  await db.insert(notifications).values({ type: "inquiry", title: "New Inquiry Received", message: `${body.name} submitted an inquiry: ${body.subject}` });
  return NextResponse.json({ success: true });
}

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  return NextResponse.json(data);
}

export async function DELETE(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  const { eq } = await import("drizzle-orm");
  await db.delete(inquiries).where(eq(inquiries.id, id));
  return NextResponse.json({ success: true });
}
