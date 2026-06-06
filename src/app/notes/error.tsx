"use client";
import Button from "@/components/ui/Button";
import PageContainer from "@/components/layout/PageContainer";

export default function NotesError({ reset }: { reset: () => void }) {
    return (
        <PageContainer>
            <div style={{ padding: "60px 0", textAlign: "center" }}>
                <h3 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>Failed to load notes</h3>
                <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>Something went wrong while fetching your notes.</p>
                <Button onClick={reset}>Retry</Button>
            </div>
        </PageContainer>
    );
}