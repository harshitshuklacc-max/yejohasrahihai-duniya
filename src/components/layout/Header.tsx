"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, LogIn } from "lucide-react";
import { SITE_NAME, igLink } from "@/lib/utils";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/gallery", label: "Gallery" },
  { href: "/locate-us", label: "Locate Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-navy-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt={SITE_NAME} width={40} height={40} className="rounded-full" />
          <span className="font-bold text-lg hidden sm:block">{SITE_NAME}</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
          {nav.map((n) => <Link key={n.href} href={n.href} className="text-white/80 hover:text-accent-cyan transition-colors">{n.label}</Link>)}
          <a href={igLink()} target="_blank" rel="noopener" className="text-white/80 hover:text-accent-cyan">Instagram</a>
          <Link href="/admin/login" className="flex items-center gap-1 bg-accent-cyan/20 text-accent-cyan px-4 py-2 rounded-lg hover:bg-accent-cyan hover:text-navy-dark transition-all font-semibold">
            <LogIn size={16} /> Admin Login
          </Link>
        </nav>
        <button className="lg:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-4 py-4 space-y-3">
          {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 text-white/80 hover:text-accent-cyan">{n.label}</Link>)}
          <a href={igLink()} target="_blank" rel="noopener" className="block py-2">Instagram</a>
          <Link href="/admin/login" onClick={() => setOpen(false)} className="flex items-center gap-2 py-2 text-accent-cyan font-semibold"><LogIn size={16} /> Admin Login</Link>
        </div>
      )}
    </header>
  );
}
