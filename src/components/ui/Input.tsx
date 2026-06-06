"use client";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
    label: string;
    multiline?: boolean;
    rows?: number;
    error?: string;
}

export default function Input({ label, multiline, rows = 4, error, name, ...props }: InputProps) {
    const baseStyle: React.CSSProperties = {
        width: "100%",
        background: "var(--bg-secondary)",
        border: `1px solid ${error ? "#331111" : "var(--border)"}`,
        borderRadius: "12px",
        padding: "12px 16px",
        fontSize: "14px",
        color: "var(--text-primary)",
        outline: "none",
        fontFamily: "Inter, sans-serif",
        transition: "border-color 0.15s",
    };

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={{ fontSize: "12px", fontWeight: "600", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                {label}
            </label>
            {multiline ? (
                <textarea
                    name={name}
                    rows={rows}
                    style={{ ...baseStyle, resize: "vertical" }}
                    {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
                />
            ) : (
                <input
                    name={name}
                    style={baseStyle}
                    {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
                />
            )}
            {error && <span style={{ fontSize: "12px", color: "#ff4444" }}>{error}</span>}
        </div>
    );
}