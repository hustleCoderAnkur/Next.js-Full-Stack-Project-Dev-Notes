import { NextRequest } from "next/server";
import { getNoteById, updateNote, deleteNote } from "@/services/note.service";
import { updateNoteSchema } from "@/lib/validations";
import { successResponse, errorResponse } from "@/api/responses";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const note = await getNoteById(id);
        if (!note) return errorResponse("Note not found", 404);
        return successResponse(JSON.parse(JSON.stringify(note)));
    } catch {
        return errorResponse("Failed to fetch note", 500);
    }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await req.json();
        const parsed = updateNoteSchema.safeParse(body);

        if (!parsed.success) {
            return errorResponse("Validation failed", 400);
        }

        const note = await updateNote(id, parsed.data);
        if (!note) return errorResponse("Note not found", 404);
        return successResponse(JSON.parse(JSON.stringify(note)), "Note updated");
    } catch {
        return errorResponse("Failed to update note", 500);
    }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const note = await deleteNote(id);
        if (!note) return errorResponse("Note not found", 404);
        return successResponse(null, "Note deleted");
    } catch {
        return errorResponse("Failed to delete note", 500);
    }
}