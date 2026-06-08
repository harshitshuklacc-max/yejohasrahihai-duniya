"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useDropzone } from "react-dropzone";
import { Upload, Trash2, Search } from "lucide-react";

type GalleryItem = { id: number; fileName: string; fileUrl: string; mediaType: string; category: string; title: string | null; createdAt: string };

export default function GalleryAdminPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<number[]>([]);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState("General");

  const load = useCallback(() => { fetch("/api/gallery").then((r) => r.json()).then(setItems); }, []);
  useEffect(() => { load(); }, [load]);

  const onDrop = useCallback(async (files: File[]) => {
    setUploading(true);
    const fd = new FormData();
    files.forEach((f) => fd.append("files", f));
    fd.append("category", category);
    await fetch("/api/gallery", { method: "POST", body: fd });
    setUploading(false);
    load();
  }, [category, load]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept: { "image/*": [], "video/*": [] } });

  const filtered = items.filter((i) => {
    if (filter !== "all" && i.mediaType !== filter) return false;
    if (search && !i.fileName.toLowerCase().includes(search.toLowerCase()) && !(i.title || "").toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  async function bulkDelete() {
    if (!selected.length) return;
    await fetch("/api/gallery", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ids: selected }) });
    setSelected([]);
    load();
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Gallery Management</h1>
      <div {...getRootProps()} className={`border-2 border-dashed rounded-xl p-8 text-center mb-6 cursor-pointer transition-colors ${isDragActive ? "border-accent-cyan bg-accent-cyan/10" : "border-white/20 hover:border-accent-cyan/50"}`}>
        <input {...getInputProps()} />
        <Upload className="mx-auto mb-2 text-accent-cyan" size={32} />
        <p>{uploading ? "Uploading..." : "Drag & drop images/videos here, or click to select"}</p>
        <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" className="input-field max-w-xs mx-auto mt-4" onClick={(e) => e.stopPropagation()} />
      </div>
      <div className="flex gap-4 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-[200px]"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-field pl-10" /></div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field w-auto"><option value="all">All</option><option value="image">Images</option><option value="video">Videos</option></select>
        {selected.length > 0 && <button onClick={bulkDelete} className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg flex items-center gap-2"><Trash2 size={16} /> Delete ({selected.length})</button>}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className={`relative aspect-square rounded-xl overflow-hidden border-2 cursor-pointer ${selected.includes(item.id) ? "border-accent-cyan" : "border-transparent"}`} onClick={() => setSelected((s) => s.includes(item.id) ? s.filter((x) => x !== item.id) : [...s, item.id])}>
            {item.mediaType === "image" ? <Image src={item.fileUrl} alt={item.title || item.fileName} fill className="object-cover" /> : <video src={item.fileUrl} className="w-full h-full object-cover" />}
            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2 text-xs truncate">{item.title || item.fileName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
