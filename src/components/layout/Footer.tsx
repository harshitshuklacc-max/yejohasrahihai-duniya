import Link from "next/link";
import Image from "next/image";
import { SITE_NAME, TAGLINE, PHONE, waLink, igLink, telLink } from "@/lib/utils";
import { LogIn } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Image src="/logo.svg" alt={SITE_NAME} width={48} height={48} className="rounded-full" />
            <div><h3 className="font-bold">{SITE_NAME}</h3><p className="text-accent-cyan text-sm">{TAGLINE}</p></div>
          </div>
          <p className="text-white/60 text-sm">Empowering students across Chhattisgarh with quality education.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="space-y-2 text-white/60 text-sm">
            <Link href="/about" className="block hover:text-accent-cyan">About Us</Link>
            <Link href="/courses" className="block hover:text-accent-cyan">Courses</Link>
            <Link href="/gallery" className="block hover:text-accent-cyan">Gallery</Link>
            <Link href="/locate-us" className="block hover:text-accent-cyan">Locate Us</Link>
            <Link href="/contact" className="block hover:text-accent-cyan">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <div className="space-y-2 text-white/60 text-sm">
            <a href={telLink()} className="block hover:text-accent-cyan">+91 {PHONE}</a>
            <a href={waLink()} target="_blank" rel="noopener" className="block hover:text-accent-cyan">WhatsApp</a>
            <a href={igLink()} target="_blank" rel="noopener" className="block hover:text-accent-cyan">@education_hub_korba_bsp_janjgi</a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Admin</h4>
          <Link href="/admin/login" className="inline-flex items-center gap-2 text-accent-cyan hover:text-accent-blue font-semibold">
            <LogIn size={16} /> Admin Login
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
        &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
