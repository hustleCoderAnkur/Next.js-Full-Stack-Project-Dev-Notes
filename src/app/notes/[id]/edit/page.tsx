import { getNoteById } from "@/services/note.service";
import { notFound } from "next/navigation";
import NoteForm from "@/components/notes/NoteForm";
import PageContainer from "@/components/layout/PageContainer";
import { updateNoteAction } from "@/actions/update-note";
import { INote } from "@/types/note";

export default async function EditNotePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const rawNote = await getNoteById(id);
    if (!rawNote) notFound();
    const note: INote = JSON.parse(JSON.stringify(rawNote));

    const boundAction = updateNoteAction.bind(null, id);

    return (
        <PageContainer>
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "800", letterSpacing: "-0.5px" }}>Edit Note</h2>
                <p style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "4px" }}>
                    Update your note details
                </p>
            </div>
            <NoteForm note={note} action={boundAction} />
        </PageContainer>
    );
}