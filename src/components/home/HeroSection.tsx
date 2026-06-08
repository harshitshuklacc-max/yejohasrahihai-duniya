"use client";
import Image from "next/image";
import { useState } from "react";
import { SITE_NAME, TAGLINE, waLink, telLink } from "@/lib/utils";
import { Phone, MessageCircle, FileText, GraduationCap } from "lucide-react";
import { ApplyForm } from "@/components/forms/ApplyForm";
import { InquiryForm } from "@/components/forms/InquiryForm";

export function HeroSection() {
  const [modal, setModal] = useState<"apply" | "inquiry" | null>(null);
  const images = ["/building-1.svg", "/building-2.svg"];
  const [idx, setIdx] = useState(0);

  return (
    <>
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={images[idx]} alt="Education Hub Campus" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div>
            <Image src="/logo.svg" alt={SITE_NAME} width={80} height={80} className="rounded-full mb-6 border-2 border-accent-cyan" />
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{SITE_NAME}</h1>
            <p className="text-xl text-accent-cyan mb-2">{TAGLINE}</p>
            <p className="text-white/70 mb-8 max-w-lg">Premier coaching center across Chhattisgarh. Expert faculty, proven results, modern infrastructure.</p>
            <div className="flex flex-wrap gap-3">
              <a href={telLink()} className="btn-primary flex items-center gap-2"><Phone size={18} /> Call Now</a>
              <a href={waLink()} target="_blank" rel="noopener" className="btn-outline flex items-center gap-2"><MessageCircle size={18} /> WhatsApp</a>
              <button onClick={() => setModal("inquiry")} className="btn-outline flex items-center gap-2"><FileText size={18} /> Inquiry</button>
              <button onClick={() => setModal("apply")} className="btn-primary flex items-center gap-2 bg-accent-blue"><GraduationCap size={18} /> Apply Now</button>
            </div>
          </div>
          <div className="hidden lg:flex gap-4 justify-end">
            {images.map((img, i) => (
              <button key={img} onClick={() => setIdx(i)} className={`relative w-48 h-64 rounded-xl overflow-hidden border-2 transition-all ${idx === i ? "border-accent-cyan scale-105" : "border-white/20"}`}>
                <Image src={img} alt={`Building ${i + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-accent-cyan/20 border border-accent-cyan/40 rounded-full px-6 py-2 text-accent-cyan font-semibold animate-pulse">
          Admissions Open — Apply Today!
        </div>
      </section>
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-navy-light rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-bold mb-4">{modal === "apply" ? "Apply for Admission" : "Send Inquiry"}</h2>
            {modal === "apply" ? <ApplyForm onSuccess={() => setModal(null)} /> : <InquiryForm onSuccess={() => setModal(null)} />}
          </div>
        </div>
      )}
    </>
  );
}
