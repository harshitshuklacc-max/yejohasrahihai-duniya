"use client";
import { useState } from "react";
import Image from "next/image";
import { Wand2, Download } from "lucide-react";

type GenImage = { id: number; fileUrl: string; title: string | null };

export default function AIImagesPage() {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<GenImage[]>([]);

  async function generate() {
    setLoading(true);
    const res = await fetch("/api/ai/image", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
    const data = await res.json();
    setImages((p) => [data, ...p]);
    setLoading(false);
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2"><Wand2 className="text-accent-cyan" /> AI Promotional Image Generator</h1>
      <div className="card-premium mb-6 space-y-4">
        <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the promotional image..." className="input-field" rows={3} required />
        <button onClick={generate} disabled={loading || !prompt} className="btn-primary">{loading ? "Generating..." : "Generate Image"}</button>
      </div>
      <div className="grid md:grid-cols-3 gap-4">{images.map((img) => (
        <div key={img.id} className="card-premium">
          <div className="relative aspect-square rounded-lg overflow-hidden mb-3"><Image src={img.fileUrl} alt={img.title || "AI Generated"} fill className="object-cover" /></div>
          <p className="text-sm text-white/60 truncate">{img.title}</p>
          <a href={img.fileUrl} download className="text-accent-cyan text-sm flex items-center gap-1 mt-2"><Download size={14} /> Download</a>
        </div>
      ))}</div>
    </div>
  );
}
