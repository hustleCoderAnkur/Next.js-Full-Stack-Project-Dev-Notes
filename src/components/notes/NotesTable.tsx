"use client";

import Link from "next/link";
import { INote } from "@/types/note";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/utils";
import { useSearch } from "@/hooks/useSearch";
import EmptyState from "@/components/ui/EmptyState";
import { Search } from "lucide-react";

export default function NotesTable({ notes }: { notes: INote[] }) {
    const { query, setQuery, statusFilter, setStatusFilter, filtered } = useSearch(notes);

    const selectStyle: React.CSSProperties = {
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "8px 12px",
        color: "var(--text-secondary)",
        fontSize: "13px",
        outline: "none",
        cursor: "pointer",
    };

    return (
        <div>
            <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "10px", padding: "8px 14px", flex: 1 }}>
                    <Search size={13} color="var(--text-muted)" />
                    <input
                        placeholder="Search notes..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        style={{ background: "none", border: "none", outline: "none", fontSize: "13px", color: "var(--text-primary)", width: "100%" }}
                    />
                </div>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={selectStyle}>
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="archived">Archived</option>
                </select>
            </div>

            {filtered.length === 0 ? (
                <EmptyState message="No notes match your search" />
            ) : (
                <div style={{ border: "1px solid var(--border)", borderRadius: "16px", overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 80px", padding: "12px 20px", background: "var(--bg-secondary)", borderBottom: "1px solid var(--border)" }}>
                        {["Title", "Category", "Status", "Created", ""].map((h) => (
                            <div key={h} style={{ fontSize: "11px", fontWeight: "600", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</div>
                        ))}
                    </div>

                    {filtered.map((note) => (
                        <div
                            key={note._id}
                            style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 80px", padding: "16px 20px", borderBottom: "1px solid var(--border)", transition: "background 0.15s", alignItems: "center" }}
                            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "var(--bg-hover)")}
                            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
                        >
                            <div>
                                <div style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{note.title}</div>
                                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "280px" }}>
                                    {note.description}
                                </div>
                            </div>
                            <div style={{ fontSize: "13px", color: "var(--text-secondary)", textTransform: "capitalize" }}>{note.category}</div>
                            <div><Badge label={note.status} /></div>
                            <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{formatDate(note.createdAt)}</div>
                            <div style={{ display: "flex", gap: "8px" }}>
                                <Link href={`/notes/${note._id}`} style={{ fontSize: "12px", color: "var(--text-secondary)", textDecoration: "none", padding: "4px 10px", border: "1px solid var(--border)", borderRadius: "8px" }}>
                                    View
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}