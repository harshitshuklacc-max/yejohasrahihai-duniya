import { InquiryForm } from "@/components/forms/InquiryForm";
import { PHONE, waLink, igLink, telLink } from "@/lib/utils";
import { Phone, MessageCircle, Instagram, MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="section-title text-center">Contact Us</h1>
        <p className="section-subtitle text-center">We&apos;d love to hear from you</p>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <a href={telLink()} className="card-premium flex items-center gap-4 hover:border-accent-cyan/50"><Phone className="text-accent-cyan" size={24} /><div><p className="font-bold">Call Us</p><p className="text-white/60">+91 {PHONE}</p></div></a>
            <a href={waLink()} target="_blank" rel="noopener" className="card-premium flex items-center gap-4 hover:border-accent-cyan/50"><MessageCircle className="text-green-400" size={24} /><div><p className="font-bold">WhatsApp</p><p className="text-white/60">+91 {PHONE}</p></div></a>
            <a href={igLink()} target="_blank" rel="noopener" className="card-premium flex items-center gap-4 hover:border-accent-cyan/50"><Instagram className="text-pink-400" size={24} /><div><p className="font-bold">Instagram</p><p className="text-white/60">@education_hub_korba_bsp_janjgi</p></div></a>
            <div className="card-premium flex items-center gap-4"><MapPin className="text-accent-cyan" size={24} /><div><p className="font-bold">Branches</p><p className="text-white/60">Bilaspur, Janjgir & Korba</p></div></div>
          </div>
          <div className="card-premium"><h2 className="text-xl font-bold mb-4">Send Inquiry</h2><InquiryForm /></div>
        </div>
      </div>
    </div>
  );
}
