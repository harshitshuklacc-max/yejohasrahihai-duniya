import Image from "next/image";
import { GraduationCap, Target, Eye, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="section-title text-center">About Education Hub Chhattisgarh</h1>
        <p className="section-subtitle text-center">Your Gateway to Academic Success</p>
        <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div className="space-y-4 text-white/80">
            <p>Education Hub Chhattisgarh is a premier coaching institution with branches across Bilaspur, Janjgir, and Korba. We are committed to providing quality education and helping students achieve their academic goals.</p>
            <p>Our experienced faculty, modern teaching methods, and personalized attention make us the preferred choice for students and parents across Chhattisgarh.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Image src="/building-1.svg" alt="Campus" width={400} height={300} className="rounded-xl object-cover h-48 w-full" />
            <Image src="/building-2.svg" alt="Campus" width={400} height={300} className="rounded-xl object-cover h-48 w-full" />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="card-premium"><Target className="text-accent-cyan mb-4" size={32} /><h2 className="text-xl font-bold mb-2">Our Mission</h2><p className="text-white/70">To empower every student with knowledge, skills, and confidence to excel in academics and beyond.</p></div>
          <div className="card-premium"><Eye className="text-accent-cyan mb-4" size={32} /><h2 className="text-xl font-bold mb-2">Our Vision</h2><p className="text-white/70">To be Chhattisgarh&apos;s most trusted educational institution, shaping future leaders and achievers.</p></div>
        </div>
        <h2 className="section-title text-center mb-8">Faculty Highlights</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {["Expert Subject Teachers", "Years of Teaching Experience", "Personalized Student Mentoring"].map((f) => (
            <div key={f} className="card-premium text-center"><GraduationCap className="mx-auto mb-3 text-accent-cyan" size={32} /><p className="font-semibold">{f}</p></div>
          ))}
        </div>
        <h2 className="section-title text-center mb-8">Achievements</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {["95% Board Exam Pass Rate", "500+ Successful Students", "4 Branches Across CG"].map((a) => (
            <div key={a} className="card-premium text-center"><Award className="mx-auto mb-3 text-accent-cyan" size={32} /><p className="font-semibold">{a}</p></div>
          ))}
        </div>
      </div>
    </div>
  );
}
