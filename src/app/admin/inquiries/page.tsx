"use client";
import { useState, useEffect } from "react";
import { Download, Search, Trash2 } from "lucide-react";

type Inq = { id: number; name: string; email: string; phone: string; subject: string; message: string; createdAt: string };

export default function InquiriesPage() {
  const [items, setItems] = useState<Inq[]>([]);
  const [search, setSearch] = useState("");
  useEffect(() => { fetch("/api/inquiries").then((r) => r.json()).then(setItems); }, []);

  const filtered = items.filter((i) => !search || i.name.toLowerCase().includes(search.toLowerCase()) || i.subject.toLowerCase().includes(search.toLowerCase()));

  async function del(id: number) { await fetch("/api/inquiries", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); setItems((p) => p.filter((i) => i.id !== id)); }

  function exportCSV() {
    const csv = ["Name,Email,Phone,Subject,Message,Date", ...filtered.map((i) => `${i.name},${i.email},${i.phone},${i.subject},"${i.message}",${i.createdAt}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" }); const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "inquiries.csv"; a.click();
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6"><h1 className="text-3xl font-bold">Inquiries</h1><button onClick={exportCSV} className="btn-outline flex items-center gap-2 text-sm py-2"><Download size={16} /> Export</button></div>
      <div className="relative mb-6"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-field pl-10" /></div>
      <div className="space-y-4">{filtered.map((i) => (
        <div key={i.id} className="card-premium flex justify-between">
          <div><h3 className="font-bold">{i.name} — {i.subject}</h3><p className="text-white/60 text-sm">{i.email} | {i.phone}</p><p className="mt-2">{i.message}</p><p className="text-white/40 text-xs mt-2">{new Date(i.createdAt).toLocaleString()}</p></div>
          <button onClick={() => del(i.id)} className="text-red-400 hover:text-red-300"><Trash2 size={18} /></button>
        </div>
      ))}</div>
    </div>
  );
}
