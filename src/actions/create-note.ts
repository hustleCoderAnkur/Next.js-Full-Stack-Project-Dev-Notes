"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createNote } from "@/services/note.service";
import { createNoteSchema } from "@/lib/validations";

export async function createNoteAction(formData: FormData) {
    const raw = {
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        category: formData.get("category") as string,
        status: formData.get("status") as string,
    };

    const parsed = createNoteSchema.safeParse(raw);

    if (!parsed.success) {
        const errors = parsed.error.flatten().fieldErrors;
        return { success: false, errors };
    }

    try {
        await createNote(parsed.data);
        revalidatePath("/notes");
        revalidatePath("/");
    } catch {
        return { success: false, errors: { title: ["Failed to create note"] } };
    }

    redirect("/notes");
}