export default function Skeleton({ height = 40, style }: { height?: number; style?: React.CSSProperties }) {
    return (
        <div
            className="skeleton"
            style={{ height, borderRadius: "12px", ...style }}
        />
    );
}