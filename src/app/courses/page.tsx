import Image from "next/image";
import { db } from "@/lib/db";
import { courses } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Courses" };
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courseList = await db.select().from(courses).where(eq(courses.isActive, true));
  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="section-title text-center">Our Courses</h1>
        <p className="section-subtitle text-center">Programs Designed for Academic Excellence</p>
        <div className="grid md:grid-cols-3 gap-6">
          {courseList.length > 0 ? courseList.map((c) => (
            <div key={c.id} className="card-premium">
              {c.imageUrl && <Image src={c.imageUrl} alt={c.name} width={400} height={200} className="rounded-lg mb-4 h-48 object-cover w-full" />}
              <h3 className="font-bold text-lg">{c.name}</h3>
              <p className="text-accent-cyan text-sm mb-2">{c.category} {c.duration && `• ${c.duration}`}</p>
              <p className="text-white/70">{c.description}</p>
            </div>
          )) : <p className="text-white/60 col-span-3 text-center">Courses will be listed soon. Contact us at 9098888246 for details.</p>}
        </div>
      </div>
    </div>
  );
}
