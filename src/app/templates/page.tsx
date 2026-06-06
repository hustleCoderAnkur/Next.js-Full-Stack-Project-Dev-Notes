import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";

export const revalidate = 60; 

const TEMPLATES = [
    { title: "Daily Standup", desc: "What I did, doing, and blockers", category: "work" },
    { title: "Meeting Notes", desc: "Agenda, discussion, action items", category: "work" },
    { title: "Study Plan", desc: "Topics, resources, timeline", category: "study" },
    { title: "Project Idea", desc: "Problem, solution, tech stack", category: "idea" },
    { title: "Weekly Review", desc: "Wins, losses, next week goals", category: "personal" },
    { title: "Bug Report", desc: "Steps, expected, actual, fix", category: "work" },
];

export default function TemplatesPage() {
    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>Templates</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
                    ISR page regenerates every 60 seconds
                </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
                {TEMPLATES.map((t) => (
                    <Card key={t.title}>
                        <div style={{ fontSize: "10px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "10px", fontWeight: "600" }}>
                            {t.category}
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: "700", marginBottom: "8px" }}>{t.title}</div>
                        <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{t.desc}</div>
                    </Card>
                ))}
            </div>
        </PageContainer>
    );
}