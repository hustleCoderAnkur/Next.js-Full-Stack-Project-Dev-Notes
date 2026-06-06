import Link from "next/link";
import { FileText } from "lucide-react";

export default function EmptyState({ message = "No notes yet" }: { message?: string }) {
    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "80px 20px",
                gap: "16px",
                color: "var(--text-muted)",
            }}
        >
            <FileText size={40} strokeWidth={1} />
            <p style={{ fontSize: "15px", fontWeight: "500" }}>{message}</p>
            <Link
                href="/notes/create"
                style={{
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    border: "1px solid var(--border)",
                    padding: "8px 16px",
                    borderRadius: "10px",
                    textDecoration: "none",
                }}
            >
                Create your first note 
            </Link>
        </div>
    );
}