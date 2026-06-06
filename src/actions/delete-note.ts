"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deleteNote } from "@/services/note.service";

export async function deleteNoteAction(id: string) {
    try {
        await deleteNote(id);
        revalidatePath("/notes");
        revalidatePath("/");
    } catch {
        return { success: false, error: "Failed to delete note" };
    }
    redirect("/notes");
}