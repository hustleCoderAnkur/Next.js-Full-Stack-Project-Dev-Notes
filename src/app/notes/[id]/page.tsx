import { getNoteById } from "@/services/note.service";
import { notFound } from "next/navigation";
import PageContainer from "@/components/layout/PageContainer";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import DeleteDialog from "@/components/notes/DeleteDialog";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { INote } from "@/types/note";

export const dynamic = "force-dynamic";

export default async function NoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const rawNote = await getNoteById(id);
    if (!rawNote) notFound();
    const note: INote = JSON.parse(JSON.stringify(rawNote));

    return (
        <PageContainer>
            <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px", alignItems: "start" }}>
                {/* Left */}
                <Card>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: "12px", fontWeight: "600" }}>
                        {note.category}
                    </div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px", marginBottom: "16px" }}>
                        {note.title}
                    </h2>
                    <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: "1.7", whiteSpace: "pre-wrap" }}>
                        {note.description}
                    </p>
                </Card>

                {/* Right */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <Card>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", fontWeight: "600", textTransform: "uppercase" }}>Status</div>
                        <Badge label={note.status} />
                    </Card>
                    <Card>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px", fontWeight: "600", textTransform: "uppercase" }}>Created</div>
                        <div style={{ fontSize: "14px", fontWeight: "600" }}>{formatDate(note.createdAt)}</div>
                    </Card>
                    <Card>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "16px", fontWeight: "600", textTransform: "uppercase" }}>Actions</div>
                        <div style={{ display: "flex", gap: "10px" }}>
                            <Link href={`/notes/${note._id}/edit`} style={{ textDecoration: "none" }}>
                                <button style={{ padding: "9px 16px", background: "var(--white)", color: "var(--bg-primary)", border: "none", borderRadius: "10px", fontWeight: "700", fontSize: "13px", cursor: "pointer" }}>
                                    Edit
                                </button>
                            </Link>
                            <DeleteDialog id={note._id} />
                        </div>
                    </Card>
                </div>
            </div>
        </PageContainer>
    );
}