"use server";

import { getNoteById, getAllNotes } from "@/services/note.service";

export async function getNoteAction(id: string) {
    try {
        const note = await getNoteById(id);
        if (!note) return { success: false, error: "Note not found" };
        return { success: true, data: JSON.parse(JSON.stringify(note)) };
    } catch {
        return { success: false, error: "Failed to fetch note" };
    }
}

export async function getAllNotesAction() {
    try {
        const notes = await getAllNotes();
        return { success: true, data: JSON.parse(JSON.stringify(notes)) };
    } catch {
        return { success: false, error: "Failed to fetch notes" };
    }
}