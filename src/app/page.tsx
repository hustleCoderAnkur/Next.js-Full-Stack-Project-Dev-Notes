import { getNoteStats, getAllNotes } from "@/services/note.service";
import StatCard from "@/components/dashboard/StatCard";
import ActivityCard from "@/components/dashboard/ActivityCard";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { INote } from "@/types/note";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, notes] = await Promise.all([
    getNoteStats(),
    getAllNotes(),
  ]);

  const recentNotes: INote[] = JSON.parse(JSON.stringify(notes)).slice(0, 5);
  const latestDate = stats.latest
    ? formatDate((stats.latest as { createdAt: Date }).createdAt.toString())
    : "";

  return (
    <PageContainer>
      <div style={{ marginBottom: "32px" }}>
        <h2 style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.8px", color: "var(--white)" }}>
          Good day, Ankur 
        </h2>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", marginTop: "4px" }}>
          Here&apos;s your notes overview
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <StatCard label="Total Notes" value={stats.total} sub="All time" />
        <StatCard label="Active" value={stats.active} sub="In progress" />
        <StatCard label="Completed" value={stats.completed} sub="Finished" />
        <StatCard label="Last Updated" value={latestDate} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "16px" }}>
        <ActivityCard notes={recentNotes} />

        <Card>
          <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>Quick Actions</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { label: "Create New Note", href: "/notes/create" },
              { label: "View All Notes", href: "/notes" },
              { label: "Analytics", href: "/analytics" },
              { label: "Settings", href: "/settings" },
            ].map(({ label, href }) => (
              <Link key={href} href={href} className="dn-quick-link">
                {label} 
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </PageContainer>
  );
}