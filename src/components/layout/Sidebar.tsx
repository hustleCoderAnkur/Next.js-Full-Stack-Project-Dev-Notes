"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SIDEBAR_LINKS } from "@/constants/sidebar";

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside
            style={{
                width: "240px",
                minHeight: "100vh",
                background: "var(--bg-secondary)",
                borderRight: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column",
                padding: "24px 16px",
                position: "sticky",
                top: 0,
                flexShrink: 0,
            }}
        >
            <div style={{ marginBottom: "40px", paddingLeft: "8px" }}>
                <div style={{ fontSize: "18px", fontWeight: "800", color: "var(--white)", letterSpacing: "-0.5px" }}>
                    DevNotes
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px", fontWeight: "500" }}>
                    PRO
                </div>
            </div>

            <nav style={{ display: "flex", flexDirection: "column", gap: "4px", flex: 1 }}>
                {SIDEBAR_LINKS.map(({ label, href, icon: Icon }) => {
                    const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);
                    return (
                        <Link
                            key={href}
                            href={href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                                padding: "10px 12px",
                                borderRadius: "12px",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: isActive ? "600" : "400",
                                color: isActive ? "var(--bg-primary)" : "var(--text-secondary)",
                                background: isActive ? "var(--white)" : "transparent",
                                transition: "all 0.15s ease",
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive) {
                                    (e.currentTarget as HTMLElement).style.background = "var(--bg-hover)";
                                    (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive) {
                                    (e.currentTarget as HTMLElement).style.background = "transparent";
                                    (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
                                }
                            }}
                        >
                            <Icon size={16} />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px" }}>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", paddingLeft: "12px" }}>
                    v1.0.0  Ankur
                </div>
            </div>
        </aside>
    );
}