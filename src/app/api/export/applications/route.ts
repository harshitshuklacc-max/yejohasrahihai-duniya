import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { applications } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await db.select().from(applications).orderBy(desc(applications.createdAt));
  const csv = ["Student,Parent,Mobile,WhatsApp,Email,Class,Address,Status,Date", ...data.map((a) => `"${a.studentName}","${a.parentName}","${a.mobile}","${a.whatsapp}","${a.email}","${a.className}","${a.address}","${a.status}","${a.createdAt}"`)].join("\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=applications.csv" } });
}
