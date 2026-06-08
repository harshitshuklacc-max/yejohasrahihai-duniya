import { db } from "@/lib/db";
import { branches } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { MapPin, Navigation } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Locate Us" };
export const dynamic = "force-dynamic";

export default async function LocateUsPage() {
  const branchList = await db.select().from(branches).where(eq(branches.isActive, true)).orderBy(branches.sortOrder);
  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="section-title text-center">Locate Us</h1>
        <p className="section-subtitle text-center">Find Our Branches Across Chhattisgarh</p>
        <div className="space-y-12">
          {branchList.map((b) => (
            <div key={b.id} className="card-premium">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-accent-cyan mb-4 flex items-center gap-2"><MapPin size={24} /> {b.name}</h2>
                  <p className="text-white/80 mb-2">{b.address}</p>
                  <p className="text-white/60 mb-4">{b.city}</p>
                  {b.phone && <p className="text-white/60 mb-4">Phone: {b.phone}</p>}
                  {b.mapDirectionsUrl && (
                    <a href={b.mapDirectionsUrl} target="_blank" rel="noopener" className="btn-primary inline-flex items-center gap-2 text-sm">
                      <Navigation size={16} /> Get Directions
                    </a>
                  )}
                </div>
                {b.mapEmbedUrl && (
                  <div className="rounded-xl overflow-hidden h-64 lg:h-auto">
                    <iframe src={b.mapEmbedUrl} width="100%" height="100%" style={{ border: 0, minHeight: 256 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title={`Map - ${b.name}`} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
