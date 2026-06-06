"use client";

import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    loading?: boolean;
}

const styles: Record<Variant, React.CSSProperties> = {
    primary: {
        background: "var(--white)",
        color: "var(--bg-primary)",
        border: "none",
    },
    secondary: {
        background: "var(--bg-card)",
        color: "var(--text-primary)",
        border: "1px solid var(--border)",
    },
    ghost: {
        background: "transparent",
        color: "var(--text-secondary)",
        border: "1px solid var(--border)",
    },
    danger: {
        background: "transparent",
        color: "#ff4444",
        border: "1px solid #331111",
    },
};

export default function Button({
    variant = "primary",
    loading,
    children,
    style,
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            disabled={loading || props.disabled}
            style={{
                ...styles[variant],
                padding: "9px 18px",
                borderRadius: "10px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: loading || props.disabled ? "not-allowed" : "pointer",
                opacity: loading || props.disabled ? 0.5 : 1,
                transition: "all 0.15s",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                ...style,
            }}
            onMouseDown={(e) => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)")}
            onMouseUp={(e) => ((e.currentTarget as HTMLButtonElement).style.transform = "scale(1)")}
        >
            {loading ? "Loading..." : children}
        </button>
    );
}