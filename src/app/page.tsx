import Image from "next/image";
import Link from "next/link";
import { HeroSection } from "@/components/home/HeroSection";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { db } from "@/lib/db";
import { courses, branches, announcements } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";
import { GraduationCap, Users, Trophy, BookOpen, Star } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [courseList, branchList, announcementList] = await Promise.all([
    db.select().from(courses).where(eq(courses.isActive, true)).limit(6),
    db.select().from(branches).where(eq(branches.isActive, true)).orderBy(branches.sortOrder),
    db.select().from(announcements).where(eq(announcements.isActive, true)).orderBy(desc(announcements.createdAt)).limit(3),
  ]);

  return (
    <>
      <HeroSection />
      <section className="py-20 bg-gradient-premium">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">About Education Hub</h2>
          <p className="section-subtitle">Excellence in Education Since Day One</p>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-white/80">
              <p>Education Hub Chhattisgarh is a premier coaching institution dedicated to nurturing academic excellence across Bilaspur, Janjgir, and Korba.</p>
              <p>With expert faculty, modern infrastructure, and personalized attention, we help students achieve their dreams.</p>
              <Link href="/about" className="btn-outline inline-block">Learn More</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image src="/building-1.svg" alt="Campus" width={400} height={300} className="rounded-xl object-cover h-48 w-full" />
              <Image src="/building-2.svg" alt="Campus" width={400} height={300} className="rounded-xl object-cover h-48 w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">Why Choose Us</h2>
          <p className="section-subtitle text-center">What Sets Us Apart</p>
          <div className="grid md:grid-cols-4 gap-6">
            {[{ icon: GraduationCap, t: "Expert Faculty", d: "Experienced educators dedicated to student success" }, { icon: Users, t: "Small Batches", d: "Personalized attention for every student" }, { icon: Trophy, t: "Proven Results", d: "Consistent top performers year after year" }, { icon: BookOpen, t: "Modern Curriculum", d: "Updated study material and teaching methods" }].map((item) => (
              <div key={item.t} className="card-premium text-center">
                <item.icon className="mx-auto mb-4 text-accent-cyan" size={40} />
                <h3 className="font-bold mb-2">{item.t}</h3>
                <p className="text-white/60 text-sm">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-premium">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title">Our Courses</h2>
          <p className="section-subtitle">Programs Designed for Success</p>
          <div className="grid md:grid-cols-3 gap-6">
            {courseList.length > 0 ? courseList.map((c) => (
              <div key={c.id} className="card-premium">
                {c.imageUrl && <Image src={c.imageUrl} alt={c.name} width={400} height={200} className="rounded-lg mb-4 h-40 object-cover w-full" />}
                <h3 className="font-bold text-lg">{c.name}</h3>
                <p className="text-accent-cyan text-sm mb-2">{c.category}</p>
                <p className="text-white/60 text-sm line-clamp-2">{c.description}</p>
              </div>
            )) : <p className="text-white/60 col-span-3 text-center">Courses coming soon. Contact us for details.</p>}
          </div>
          <div className="text-center mt-8"><Link href="/courses" className="btn-primary">View All Courses</Link></div>
        </div>
      </section>

      <section className="py-20 bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">Student Success</h2>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {["95% Board Exam Pass Rate", "500+ Students Enrolled", "4 Branches Across CG"].map((s) => (
              <div key={s} className="card-premium text-center"><Star className="mx-auto mb-2 text-accent-cyan" /><p className="font-bold text-xl">{s}</p></div>
            ))}
          </div>
        </div>
      </section>

      <GalleryPreview />

      {announcementList.length > 0 && (
        <section className="py-20 bg-gradient-premium">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="section-title">Latest Announcements</h2>
            <div className="space-y-4 mt-6">
              {announcementList.map((a) => (
                <div key={a.id} className="card-premium"><h3 className="font-bold">{a.title}</h3><p className="text-white/60 mt-2">{a.content}</p></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-navy-dark">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-title text-center">Our Branches</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {branchList.map((b) => (
              <div key={b.id} className="card-premium">
                <h3 className="font-bold text-accent-cyan">{b.name}</h3>
                <p className="text-white/60 text-sm mt-2">{b.address}</p>
                <p className="text-white/60 text-sm">{b.city}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8"><Link href="/locate-us" className="btn-outline">Locate Us</Link></div>
        </div>
      </section>

      <section className="py-20 bg-gradient-premium">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div><h2 className="section-title">Send an Inquiry</h2><p className="section-subtitle">We&apos;ll get back to you shortly</p><InquiryForm /></div>
          <div><h2 className="section-title">Apply for Admission</h2><p className="section-subtitle">Start your journey with us</p><ApplyForm /></div>
        </div>
      </section>
    </>
  );
}
