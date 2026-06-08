"use client";
import { useState } from "react";

export function InquiryForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
    setLoading(false);
    if (res.ok) { setMsg("Inquiry submitted successfully!"); e.currentTarget.reset(); onSuccess?.(); }
    else setMsg("Failed to submit. Please try again.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="name" placeholder="Your Name" required className="input-field" />
      <input name="email" type="email" placeholder="Email" required className="input-field" />
      <input name="phone" placeholder="Phone Number" required className="input-field" />
      <input name="subject" placeholder="Subject" required className="input-field" />
      <textarea name="message" placeholder="Your Message" required rows={4} className="input-field" />
      <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "Sending..." : "Send Inquiry"}</button>
      {msg && <p className="text-accent-cyan text-sm">{msg}</p>}
    </form>
  );
}
