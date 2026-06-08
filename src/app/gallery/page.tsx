"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Search } from "lucide-react";

type Item = { id: number; fileName: string; fileUrl: string; mediaType: string; category: string; title: string | null };

export default function GalleryPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [catFilter, setCatFilter] = useState("all");
  const [lightbox, setLightbox] = useState(-1);

  useEffect(() => { fetch("/api/gallery").then((r) => r.json()).then(setItems); }, []);

  const categories = ["all", ...new Set(items.map((i) => i.category))];
  const filtered = items.filter((i) => {
    if (filter !== "all" && i.mediaType !== filter) return false;
    if (catFilter !== "all" && i.category !== catFilter) return false;
    if (search && !i.fileName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  const images = filtered.filter((i) => i.mediaType === "image");

  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="section-title text-center">Gallery</h1>
        <p className="section-subtitle text-center">Campus Life, Events & Achievements</p>
        <div className="flex gap-4 mb-8 flex-wrap justify-center">
          <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-field pl-10 w-64" /></div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input-field w-auto"><option value="all">All Media</option><option value="image">Images</option><option value="video">Videos</option></select>
          <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="input-field w-auto">{categories.map((c) => <option key={c} value={c}>{c === "all" ? "All Categories" : c}</option>)}</select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, idx) => (
            <div key={item.id} className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group" onClick={() => item.mediaType === "image" ? setLightbox(images.indexOf(item)) : undefined}>
              {item.mediaType === "image" ? <Image src={item.fileUrl} alt={item.title || item.fileName} fill className="object-cover group-hover:scale-110 transition-transform duration-500" /> : <video src={item.fileUrl} className="w-full h-full object-cover" controls />}
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity">{item.title || item.fileName}</div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && <p className="text-center text-white/60 mt-8">No media found.</p>}
      </div>
      <Lightbox open={lightbox >= 0} close={() => setLightbox(-1)} index={lightbox} slides={images.map((i) => ({ src: i.fileUrl }))} />
    </div>
  );
}
