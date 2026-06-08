"use client";
import { useState, useEffect } from "react";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  useEffect(() => { fetch("/api/settings").then((r) => r.json()).then(setSettings); }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await fetch("/api/settings", { method: "PUT", body: fd });
    setMsg("Settings saved successfully!");
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2"><Settings className="text-accent-cyan" /> Website Settings</h1>
      <form onSubmit={handleSubmit} className="card-premium max-w-xl space-y-4">
        <div><label className="text-sm text-white/60">Logo</label><input name="logo" type="file" accept="image/*" className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Phone</label><input name="phone" defaultValue={settings.phone || "9098888246"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">WhatsApp</label><input name="whatsapp" defaultValue={settings.whatsapp || "9098888246"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Instagram</label><input name="instagram" defaultValue={settings.instagram || "education_hub_korba_bsp_janjgi"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Tagline</label><input name="tagline" defaultValue={settings.tagline || "Your Gateway to Academic Success"} className="input-field mt-1" /></div>
        <div><label className="text-sm text-white/60">Footer Text</label><textarea name="footerText" defaultValue={settings.footerText as string || ""} className="input-field mt-1" rows={3} /></div>
        <button type="submit" className="btn-primary">Save Settings</button>
        {msg && <p className="text-accent-cyan text-sm">{msg}</p>}
      </form>
    </div>
  );
}
