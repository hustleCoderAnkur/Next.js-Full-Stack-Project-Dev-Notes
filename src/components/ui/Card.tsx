export default function Card({
    children,
    style,
}: {
    children: React.ReactNode;
    style?: React.CSSProperties;
}) {
    return (
        <div
            className="dn-card"
            style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderRadius: "20px",
                padding: "24px",
                ...style,
            }}
        >
            {children}
        </div>
    );
}