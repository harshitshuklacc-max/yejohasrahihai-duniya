import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { gallery } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GalleryPreview() {
  const items = await db.select().from(gallery).where(eq(gallery.mediaType, "image")).orderBy(desc(gallery.createdAt)).limit(8);
  return (
    <section className="py-20 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-center">Gallery</h2>
        <p className="section-subtitle text-center">Campus Life & Achievements</p>
        {items.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {items.map((item) => (
              <div key={item.id} className="relative aspect-square rounded-xl overflow-hidden group">
                <Image src={item.fileUrl} alt={item.title || item.fileName} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["/building-1.svg", "/building-2.svg"].map((src, i) => (
              <div key={src} className="relative aspect-square rounded-xl overflow-hidden">
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-8"><Link href="/gallery" className="btn-primary">View Full Gallery</Link></div>
      </div>
    </section>
  );
}
