import Skeleton from "@/components/ui/Skeleton";
import PageContainer from "@/components/layout/PageContainer";

export default function NotesLoading() {
    return (
        <PageContainer>
            <Skeleton height={40} style={{ maxWidth: "200px", marginBottom: "24px" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {[...Array(6)].map((_, i) => <Skeleton key={i} height={56} />)}
            </div>
        </PageContainer>
    );
}