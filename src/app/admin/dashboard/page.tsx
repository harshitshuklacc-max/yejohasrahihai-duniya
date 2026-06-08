import { db } from "@/lib/db";
import { courses, applications, inquiries, gallery, branches, notifications } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { Bell } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [courseCount, appCount, inqCount, galleryItems, branchCount, recentNotifs] = await Promise.all([
    db.select().from(courses),
    db.select().from(applications),
    db.select().from(inquiries),
    db.select().from(gallery),
    db.select().from(branches),
    db.select().from(notifications).where(eq(notifications.acknowledged, false)).orderBy(desc(notifications.createdAt)).limit(5),
  ]);
  const imgCount = galleryItems.filter((g) => g.mediaType === "image").length;
  const vidCount = galleryItems.filter((g) => g.mediaType === "video").length;

  const stats = [
    { label: "Courses", value: courseCount.length, href: "/admin/courses" },
    { label: "Applications", value: appCount.length, href: "/admin/applications" },
    { label: "Inquiries", value: inqCount.length, href: "/admin/inquiries" },
    { label: "Gallery Images", value: imgCount, href: "/admin/gallery" },
    { label: "Gallery Videos", value: vidCount, href: "/admin/gallery" },
    { label: "Branches", value: branchCount.length, href: "/admin/branches" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card-premium hover:border-accent-cyan/50">
            <p className="text-white/60 text-sm">{s.label}</p>
            <p className="text-3xl font-bold text-accent-cyan">{s.value}</p>
          </Link>
        ))}
      </div>
      {recentNotifs.length > 0 && (
        <div className="card-premium">
          <h2 className="font-bold text-lg mb-4 flex items-center gap-2"><Bell size={20} className="text-accent-cyan" /> Recent Notifications</h2>
          <div className="space-y-3">
            {recentNotifs.map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 bg-navy-dark rounded-lg border border-accent-cyan/20">
                <div className="flex-1">
                  <p className="font-semibold text-accent-cyan">{n.title}</p>
                  <p className="text-white/60 text-sm">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/notifications" className="text-accent-cyan text-sm mt-4 inline-block">View All</Link>
        </div>
      )}
    </div>
  );
}
