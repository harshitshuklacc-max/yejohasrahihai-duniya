"use client";
import { useState, useEffect } from "react";

type Branch = { id: number; name: string };
type Course = { id: number; name: string };

export function ApplyForm({ onSuccess }: { onSuccess?: () => void }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [branches, setBranches] = useState<Branch[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    fetch("/api/branches").then((r) => r.json()).then(setBranches);
    fetch("/api/courses").then((r) => r.json()).then(setCourses);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await fetch("/api/applications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
    setLoading(false);
    if (res.ok) { setMsg("Application submitted successfully!"); e.currentTarget.reset(); onSuccess?.(); }
    else setMsg("Failed to submit. Please try again.");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="studentName" placeholder="Student Name" required className="input-field" />
      <input name="parentName" placeholder="Parent Name" required className="input-field" />
      <input name="mobile" placeholder="Mobile Number" required className="input-field" />
      <input name="whatsapp" placeholder="WhatsApp Number" required className="input-field" />
      <input name="email" type="email" placeholder="Email" required className="input-field" />
      <select name="branchId" required className="input-field">
        <option value="">Select Branch</option>
        {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      <select name="courseId" required className="input-field">
        <option value="">Select Course</option>
        {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <input name="className" placeholder="Class" required className="input-field" />
      <input name="address" placeholder="Address" required className="input-field" />
      <textarea name="message" placeholder="Message (Optional)" rows={3} className="input-field" />
      <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "Submitting..." : "Submit Application"}</button>
      {msg && <p className="text-accent-cyan text-sm">{msg}</p>}
    </form>
  );
}
