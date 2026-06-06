import { getStatusColor } from "@/lib/utils";

export default function Badge({ label }: { label: string }) {
    return (
        <span
            className={getStatusColor(label)}
            style={{
                padding: "3px 10px",
                borderRadius: "20px",
                fontSize: "11px",
                fontWeight: "600",
                textTransform: "capitalize",
                display: "inline-block",
            }}
        >
            {label}
        </span>
    );
}