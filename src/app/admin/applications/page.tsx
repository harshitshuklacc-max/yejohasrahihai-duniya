"use client";
import { useState, useEffect } from "react";
import { Download, Search } from "lucide-react";

type App = { id: number; studentName: string; parentName: string; mobile: string; email: string; status: string; createdAt: string; className: string };

export default function ApplicationsPage() {
  const [apps, setApps] = useState<App[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => { fetch(`/api/applications${statusFilter ? `?status=${statusFilter}` : ""}`).then((r) => r.json()).then(setApps); }, [statusFilter]);

  const filtered = apps.filter((a) => !search || a.studentName.toLowerCase().includes(search.toLowerCase()) || a.mobile.includes(search));

  async function updateStatus(id: number, status: string) {
    await fetch("/api/applications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    setApps((prev) => prev.map((a) => a.id === id ? { ...a, status } : a));
  }

  function exportCSV() {
    const csv = ["Student,Parent,Mobile,Email,Class,Status,Date", ...filtered.map((a) => `${a.studentName},${a.parentName},${a.mobile},${a.email},${a.className},${a.status},${a.createdAt}`)].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "applications.csv"; a.click();
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6"><h1 className="text-3xl font-bold">Applications</h1><button onClick={exportCSV} className="btn-outline flex items-center gap-2 text-sm py-2"><Download size={16} /> Export</button></div>
      <div className="flex gap-4 mb-6">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-field pl-10" /></div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input-field w-auto"><option value="">All Status</option>{["New","Contacted","Pending","Admitted","Rejected"].map((s) => <option key={s} value={s}>{s}</option>)}</select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-white/10 text-white/60"><th className="text-left p-3">Student</th><th className="text-left p-3">Parent</th><th className="text-left p-3">Mobile</th><th className="text-left p-3">Class</th><th className="text-left p-3">Status</th><th className="text-left p-3">Date</th></tr></thead>
          <tbody>{filtered.map((a) => (
            <tr key={a.id} className="border-b border-white/5 hover:bg-white/5">
              <td className="p-3">{a.studentName}</td><td className="p-3">{a.parentName}</td><td className="p-3">{a.mobile}</td><td className="p-3">{a.className}</td>
              <td className="p-3"><select value={a.status} onChange={(e) => updateStatus(a.id, e.target.value)} className="bg-navy-dark border border-white/20 rounded px-2 py-1 text-sm">{["New","Contacted","Pending","Admitted","Rejected"].map((s) => <option key={s} value={s}>{s}</option>)}</select></td>
              <td className="p-3 text-white/60">{new Date(a.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
