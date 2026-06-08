"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";

type Branch = { id: number; name: string; address: string; city: string; phone: string | null; mapEmbedUrl: string | null; mapDirectionsUrl: string | null };

export default function BranchesPage() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [showForm, setShowForm] = useState(false);
  useEffect(() => { fetch("/api/branches").then((r) => r.json()).then(setBranches); }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    await fetch("/api/branches", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    setShowForm(false);
    fetch("/api/branches").then((r) => r.json()).then(setBranches);
  }

  async function del(id: number) {
    await fetch("/api/branches", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setBranches((p) => p.filter((b) => b.id !== id));
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6"><h1 className="text-3xl font-bold">Branch Management</h1><button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm py-2"><Plus size={16} /> Add Branch</button></div>
      {showForm && (
        <form onSubmit={handleSubmit} className="card-premium mb-6 grid md:grid-cols-2 gap-4">
          <input name="name" placeholder="Branch Name" required className="input-field" />
          <input name="address" placeholder="Address" required className="input-field" />
          <input name="city" placeholder="City" required className="input-field" />
          <input name="phone" placeholder="Phone" className="input-field" />
          <input name="mapEmbedUrl" placeholder="Google Maps Embed URL" className="input-field" />
          <input name="mapDirectionsUrl" placeholder="Directions URL" className="input-field" />
          <button type="submit" className="btn-primary md:col-span-2">Save Branch</button>
        </form>
      )}
      <div className="space-y-4">{branches.map((b) => (
        <div key={b.id} className="card-premium flex justify-between">
          <div><h3 className="font-bold text-accent-cyan">{b.name}</h3><p className="text-white/60">{b.address}, {b.city}</p></div>
          <button onClick={() => del(b.id)} className="text-red-400"><Trash2 size={18} /></button>
        </div>
      ))}</div>
    </div>
  );
}
