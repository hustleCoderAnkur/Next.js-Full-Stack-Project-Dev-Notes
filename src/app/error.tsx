"use client";

import Button from "@/components/ui/Button";
import PageContainer from "@/components/layout/PageContainer";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
    return (
        <PageContainer>
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>⚠</div>
                <h2 style={{ fontSize: "20px", fontWeight: "700", marginBottom: "8px" }}>Something went wrong</h2>
                <p style={{ color: "var(--text-secondary)", marginBottom: "24px", fontSize: "14px" }}>{error.message}</p>
                <Button onClick={reset}>Try Again</Button>
            </div>
        </PageContainer>
    );
}