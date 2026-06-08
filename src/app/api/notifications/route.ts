import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { notifications } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await db.select().from(notifications).orderBy(desc(notifications.createdAt));
  return NextResponse.json(data);
}

export async function PATCH(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await req.json();
  await db.update(notifications).set({ acknowledged: true }).where(eq(notifications.id, id));
  return NextResponse.json({ success: true });
}
