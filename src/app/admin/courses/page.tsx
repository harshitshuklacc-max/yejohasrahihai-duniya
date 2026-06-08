"use client";
import { useState, useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import Image from "next/image";

type Course = { id: number; name: string; description: string; category: string; duration: string | null; imageUrl: string | null };

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [showForm, setShowForm] = useState(false);
  useEffect(() => { fetch("/api/courses").then((r) => r.json()).then(setCourses); }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await fetch("/api/courses", { method: "POST", body: fd });
    setShowForm(false);
    fetch("/api/courses").then((r) => r.json()).then(setCourses);
  }

  async function del(id: number) {
    await fetch("/api/courses", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    setCourses((p) => p.filter((c) => c.id !== id));
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6"><h1 className="text-3xl font-bold">Courses</h1><button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm py-2"><Plus size={16} /> Add Course</button></div>
      {showForm && (
        <form onSubmit={handleSubmit} className="card-premium mb-6 space-y-4">
          <input name="name" placeholder="Course Name" required className="input-field" />
          <textarea name="description" placeholder="Description" required className="input-field" rows={3} />
          <input name="category" placeholder="Category" required className="input-field" />
          <input name="duration" placeholder="Duration" className="input-field" />
          <input name="image" type="file" accept="image/*" className="input-field" />
          <button type="submit" className="btn-primary">Save Course</button>
        </form>
      )}
      <div className="grid md:grid-cols-3 gap-4">
        {courses.map((c) => (
          <div key={c.id} className="card-premium">
            {c.imageUrl && <Image src={c.imageUrl} alt={c.name} width={300} height={150} className="rounded-lg mb-3 h-32 object-cover w-full" />}
            <h3 className="font-bold">{c.name}</h3>
            <p className="text-accent-cyan text-sm">{c.category}</p>
            <p className="text-white/60 text-sm mt-1 line-clamp-2">{c.description}</p>
            <button onClick={() => del(c.id)} className="text-red-400 mt-3 flex items-center gap-1 text-sm"><Trash2 size={14} /> Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
