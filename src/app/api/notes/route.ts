import { NextRequest } from "next/server";
import { getAllNotes, createNote } from "@/services/note.service";
import { createNoteSchema } from "@/lib/validations";
import { successResponse, errorResponse } from "@/api/responses";

export async function GET() {
    try {
        const notes = await getAllNotes();
        return successResponse(JSON.parse(JSON.stringify(notes)));
    } catch (err) {
        console.error(err);
        return errorResponse("Failed to fetch notes", 500);
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const parsed = createNoteSchema.safeParse(body);

        if (!parsed.success) {
            return errorResponse(
                parsed.error.flatten().fieldErrors.title?.[0] || "Validation failed",
                400
            );
        }

        const note = await createNote(parsed.data);
        return successResponse(JSON.parse(JSON.stringify(note)), "Note created", 201);
    } catch (err) {
        console.error(err);
        return errorResponse("Failed to create note", 500);
    }
}