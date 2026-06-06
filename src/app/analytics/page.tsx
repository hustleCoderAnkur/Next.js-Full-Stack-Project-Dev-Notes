import { getNoteStats, getAllNotes } from "@/services/note.service";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import StatCard from "@/components/dashboard/StatCard";
import { INote } from "@/types/note";

export const dynamic = "force-dynamic";

export default async function AnalyticsPage() {
    const [stats, rawNotes] = await Promise.all([getNoteStats(), getAllNotes()]);
    const notes: INote[] = JSON.parse(JSON.stringify(rawNotes));

    const categoryCount: Record<string, number> = {};
    notes.forEach((n) => {
        categoryCount[n.category] = (categoryCount[n.category] ?? 0) + 1;
    });

    const maxCat = Math.max(...Object.values(categoryCount), 1);

    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>Analytics</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>Notes breakdown and insights</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
                <StatCard label="Total" value={stats.total} />
                <StatCard label="Active" value={stats.active} />
                <StatCard label="Completed" value={stats.completed} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {/* Status breakdown */}
                <Card>
                    <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>Status Breakdown</div>
                    {[
                        { label: "Active", value: stats.active, pct: stats.total ? (stats.active / stats.total) * 100 : 0 },
                        { label: "Completed", value: stats.completed, pct: stats.total ? (stats.completed / stats.total) * 100 : 0 },
                        { label: "Archived", value: stats.archived, pct: stats.total ? (stats.archived / stats.total) * 100 : 0 },
                    ].map((s) => (
                        <div key={s.label} style={{ marginBottom: "16px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                <span style={{ fontSize: "13px", fontWeight: "600" }}>{s.label}</span>
                                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{s.value}</span>
                            </div>
                            <div style={{ height: "6px", background: "var(--bg-hover)", borderRadius: "4px", overflow: "hidden" }}>
                                <div style={{ height: "100%", width: `${s.pct}%`, background: "var(--white)", borderRadius: "4px", transition: "width 0.5s ease" }} />
                            </div>
                        </div>
                    ))}
                </Card>

                {/* Category breakdown */}
                <Card>
                    <div style={{ fontSize: "14px", fontWeight: "700", marginBottom: "20px" }}>By Category</div>
                    {Object.entries(categoryCount).map(([cat, count]) => (
                        <div key={cat} style={{ marginBottom: "16px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                                <span style={{ fontSize: "13px", fontWeight: "600", textTransform: "capitalize" }}>{cat}</span>
                                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{count}</span>
                            </div>
                            <div style={{ height: "6px", background: "var(--bg-hover)", borderRadius: "4px", overflow: "hidden" }}>
                                <div style={{ height: "100%", width: `${(count / maxCat) * 100}%`, background: "var(--white)", borderRadius: "4px" }} />
                            </div>
                        </div>
                    ))}
                    {Object.keys(categoryCount).length === 0 && (
                        <div style={{ color: "var(--text-muted)", fontSize: "13px" }}>No data yet</div>
                    )}
                </Card>
            </div>
        </PageContainer>
    );
}