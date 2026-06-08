"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, FileText, MessageSquare, BookOpen, Image as Img, MapPin, Sparkles, Wand2, Settings, Bell, LogOut } from "lucide-react";
import { SITE_NAME } from "@/lib/utils";

const links = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/applications", label: "Applications", icon: FileText },
  { href: "/admin/inquiries", label: "Inquiries", icon: MessageSquare },
  { href: "/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/admin/gallery", label: "Gallery", icon: Img },
  { href: "/admin/branches", label: "Branches", icon: MapPin },
  { href: "/admin/ai-ads", label: "AI Ads", icon: Sparkles },
  { href: "/admin/ai-images", label: "AI Images", icon: Wand2 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/notifications", label: "Notifications", icon: Bell },
];

export function AdminSidebar() {
  const path = usePathname();
  const router = useRouter();
  if (path === "/admin/login") return null;

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <aside className="w-64 bg-black border-r border-white/10 min-h-screen p-4 hidden md:block">
      <div className="flex items-center gap-3 mb-8 px-2">
        <Image src="/logo.svg" alt={SITE_NAME} width={36} height={36} className="rounded-full" />
        <span className="font-bold text-sm">Admin Panel</span>
      </div>
      <nav className="space-y-1">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${path === l.href ? "bg-accent-cyan/20 text-accent-cyan" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
            <l.icon size={18} /> {l.label}
          </Link>
        ))}
        <button onClick={logout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-400/10 w-full mt-4">
          <LogOut size={18} /> Logout
        </button>
      </nav>
    </aside>
  );
}
