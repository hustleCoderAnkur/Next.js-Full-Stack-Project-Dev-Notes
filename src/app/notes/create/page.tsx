import NoteForm from "@/components/notes/NoteForm";
import PageContainer from "@/components/layout/PageContainer";
import { createNoteAction } from "@/actions/create-note";

export default function CreateNotePage() {
    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>Create Note</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
                    Add a new note to your collection
                </p>
            </div>
            <NoteForm action={createNoteAction} />
        </PageContainer>
    );
}