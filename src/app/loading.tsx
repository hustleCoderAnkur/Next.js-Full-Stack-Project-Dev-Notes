import Skeleton from "@/components/ui/Skeleton";
import PageContainer from "@/components/layout/PageContainer";

export default function Loading() {
    return (
        <PageContainer>
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <Skeleton height={40} style={{ maxWidth: "300px" }} />
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
                    {[...Array(4)].map((_, i) => <Skeleton key={i} height={120} />)}
                </div>
                <Skeleton height={300} />
            </div>
        </PageContainer>
    );
}