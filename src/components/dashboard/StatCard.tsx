import Card from "@/components/ui/Card";

interface StatCardProps {
    label: string;
    value: string | number;
    sub?: string;
}

export default function StatCard({ label, value, sub }: StatCardProps) {
    return (
        <Card>
            <div style={{ fontSize: "11px", fontWeight: "600", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "12px" }}>
                {label}
            </div>
            <div style={{ fontSize: "36px", fontWeight: "800", color: "var(--white)", letterSpacing: "-1px", lineHeight: 1 }}>
                {value}
            </div>
            {sub && (
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "8px" }}>
                    {sub}
                </div>
            )}
        </Card>
    );
}