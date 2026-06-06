"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search, Plus } from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
    "/": "Dashboard",
    "/notes": "Notes",
    "/notes/create": "Create Note",
    "/analytics": "Analytics",
    "/settings": "Settings",
    "/about": "About",
};

export default function Navbar() {
    const pathname = usePathname();
    const title = PAGE_TITLES[pathname] ?? "DevNotes Pro";

    return (
        <header
            style={{
                height: "60px",
                borderBottom: "1px solid var(--border)",
                background: "var(--bg-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 28px",
                position: "sticky",
                top: 0,
                zIndex: 50,
            }}
        >
            <h1 style={{ fontSize: "15px", fontWeight: "700", color: "var(--text-primary)", letterSpacing: "-0.3px" }}>
                {title}
            </h1>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        padding: "7px 12px",
                        width: "200px",
                    }}
                >
                    <Search size={13} color="var(--text-muted)" />
                    <input
                        placeholder="Search notes..."
                        style={{
                            background: "none",
                            border: "none",
                            outline: "none",
                            fontSize: "13px",
                            color: "var(--text-secondary)",
                            width: "100%",
                        }}
                    />
                </div>

                <Link
                    href="/notes/create"
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "var(--white)",
                        color: "var(--bg-primary)",
                        padding: "7px 14px",
                        borderRadius: "10px",
                        textDecoration: "none",
                        fontSize: "13px",
                        fontWeight: "600",
                        transition: "opacity 0.15s",
                    }}
                >
                    <Plus size={14} />
                    New Note
                </Link>

                <div
                    style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "50%",
                        background: "var(--white)",
                        color: "var(--bg-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "800",
                        cursor: "pointer",
                    }}
                >
                    A
                </div>
            </div>
        </header>
    );
}