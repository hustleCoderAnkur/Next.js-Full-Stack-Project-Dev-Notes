import { getAllNotes } from "@/services/note.service";
import NotesTable from "@/components/notes/NotesTable";
import PageContainer from "@/components/layout/PageContainer";
import Link from "next/link";
import { INote } from "@/types/note";

export const dynamic = "force-dynamic";

export default async function NotesPage() {
    const notes: INote[] = JSON.parse(JSON.stringify(await getAllNotes()));

    return (
        <PageContainer>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
                <div>
                    <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>All Notes</h2>
                    <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
                        {notes.length} notes total
                    </p>
                </div>
                <Link
                    href="/notes/create"
                    style={{
                        background: "var(--white)", color: "var(--bg-primary)",
                        padding: "10px 20px", borderRadius: "12px",
                        textDecoration: "none", fontSize: "14px", fontWeight: "700",
                    }}
                >
                    + New Note
                </Link>
            </div>

            <NotesTable notes={notes} />
        </PageContainer>
    );
}