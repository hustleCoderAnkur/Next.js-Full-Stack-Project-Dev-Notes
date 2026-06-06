import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";

export const dynamic = "force-static";

export default function AboutPage() {
    const concepts = [
        { label: "File-based Routing", desc: "Pages auto-routed by folder/file structure" },
        { label: "SSR (Dashboard)", desc: "force-dynamic fresh data on every request" },
        { label: "SSG (This page)", desc: "force-static built once at build time" },
        { label: "ISR (Templates)", desc: "revalidate=60 refresh every 60 seconds" },
        { label: "API Routes", desc: "GET, POST, PUT, DELETE at /api/notes" },
        { label: "Server Actions", desc: "create/update/delete via useActionState" },
        { label: "Layouts", desc: "Root layout wraps all pages with Sidebar + Navbar" },
        { label: "MongoDB + Mongoose", desc: "Database with schema validation" },
        { label: "Zod Validation", desc: "Type-safe input validation on server" },
        { label: "Error Handling", desc: "error.tsx, notFound(), structured API responses" },
    ];

    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>About DevNotes Pro</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
                    SSG page statically generated at build time
                </p>
            </div>

            <Card style={{ marginBottom: "24px" }}>
                <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: "1.7" }}>
                    DevNotes Pro is a full-stack Next.js application demonstrating SSR, SSG, ISR, API Routes,
                    Server Actions, MongoDB integration, and proper error handling all wrapped in a
                    premium black & white UI.
                </p>
            </Card>

            <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "16px" }}>Next.js Concepts Used</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
                {concepts.map((c) => (
                    <Card key={c.label}>
                        <div style={{ fontSize: "13px", fontWeight: "700", marginBottom: "4px" }}>{c.label}</div>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{c.desc}</div>
                    </Card>
                ))}
            </div>
        </PageContainer>
    );
}