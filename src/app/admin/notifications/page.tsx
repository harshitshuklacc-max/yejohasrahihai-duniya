"use client";
import { useState, useEffect } from "react";
import { Bell, Check } from "lucide-react";

type Notif = { id: number; type: string; title: string; message: string; acknowledged: boolean; createdAt: string };

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState<Notif[]>([]);
  useEffect(() => { fetch("/api/notifications").then((r) => r.json()).then(setNotifs); }, []);

  async function ack(id: number) {
    await fetch("/api/notifications", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setNotifs((p) => p.map((n) => n.id === id ? { ...n, acknowledged: true } : n));
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2"><Bell className="text-accent-cyan" /> Notifications</h1>
      <div className="space-y-3">{notifs.map((n) => (
        <div key={n.id} className={`card-premium flex justify-between ${!n.acknowledged ? "border-accent-cyan/40" : ""}`}>
          <div><p className="font-bold text-accent-cyan">{n.title}</p><p className="text-white/60">{n.message}</p><p className="text-white/40 text-xs mt-1">{new Date(n.createdAt).toLocaleString()}</p></div>
          {!n.acknowledged && <button onClick={() => ack(n.id)} className="text-accent-cyan flex items-center gap-1 text-sm"><Check size={16} /> Acknowledge</button>}
        </div>
      ))}</div>
    </div>
  );
}
