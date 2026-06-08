import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquiries } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import { getSession } from "@/lib/auth";

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const data = await db.select().from(inquiries).orderBy(desc(inquiries.createdAt));
  const csv = ["Name,Email,Phone,Subject,Message,Date", ...data.map((i) => `"${i.name}","${i.email}","${i.phone}","${i.subject}","${i.message}","${i.createdAt}"`)].join("\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": "attachment; filename=inquiries.csv" } });
}
