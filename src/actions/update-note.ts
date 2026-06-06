"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { updateNote } from "@/services/note.service";
import { updateNoteSchema } from "@/lib/validations";

export async function updateNoteAction(id: string, formData: FormData) {
    const raw = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        category: formData.get("category") as string,
        status: formData.get("status") as string,
    };

    const parsed = updateNoteSchema.safeParse(raw);

    if (!parsed.success) {
        return { success: false, errors: parsed.error.flatten().fieldErrors };
    }

    try {
        await updateNote(id, parsed.data);
        revalidatePath("/notes");
        revalidatePath(`/notes/${id}`);
        revalidatePath("/");
    } catch {
        return { success: false, errors: { title: ["Failed to update note"] } };
    }

    redirect(`/notes/${id}`);
}