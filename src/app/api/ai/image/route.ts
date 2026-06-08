import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { gallery } from "@/lib/db/schema";
import { getSession } from "@/lib/auth";
import { uploadFile } from "@/lib/storage";

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { prompt } = await req.json();
  const sdUrl = process.env.STABLE_DIFFUSION_URL || "http://localhost:7860";
  let imageUrl = "";
  try {
    const res = await fetch(`${sdUrl}/sdapi/v1/txt2img`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: `Educational coaching center promotional image, dark blue theme, professional: ${prompt}`, steps: 20, width: 512, height: 512 }),
    });
    const data = await res.json();
    if (data.images?.[0]) {
      const buf = Buffer.from(data.images[0], "base64");
      const file = new File([buf], `ai-${Date.now()}.png`, { type: "image/png" });
      imageUrl = await uploadFile(file, "ai-generated");
    }
  } catch { /* fallback below */ }
  if (!imageUrl) {
    imageUrl = `https://placehold.co/512x512/0a1628/4fc3f7?text=${encodeURIComponent("AI Promo")}`;
  }
  const [item] = await db.insert(gallery).values({
    fileName: `ai-${Date.now()}.png`, fileUrl: imageUrl, mediaType: "image", category: "AI Generated", title: prompt,
  }).returning();
  return NextResponse.json(item);
}
