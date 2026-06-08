import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { aiContent } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type, prompt } = await req.json();
  const ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434";
  let content = "";
  try {
    const res = await fetch(`${ollamaUrl}/api/generate`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "llama3.2", prompt: `Generate a ${type} advertisement for Education Hub Chhattisgarh coaching center. ${prompt}`, stream: false }),
    });
    const data = await res.json();
    content = data.response || "";
  } catch {
    content = `[${type.toUpperCase()} AD]\n\nHeadline: Unlock Your Academic Potential at Education Hub Chhattisgarh!\n\nBody: Join Chhattisgarh's premier coaching center with 4 branches across Bilaspur, Janjgir & Korba. Expert faculty, proven results, modern infrastructure.\n\nCTA: Apply Now! Call 9098888246 | WhatsApp us today!\n\nHashtags: #EducationHubCG #CoachingCenter #ChhattisgarhEducation`;
  }
  const [saved] = await db.insert(aiContent).values({ type, prompt, content }).returning();
  return NextResponse.json(saved);
}

export async function GET() {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { desc } = await import("drizzle-orm");
  const data = await db.select().from(aiContent).orderBy(desc(aiContent.createdAt));
  return NextResponse.json(data);
}
