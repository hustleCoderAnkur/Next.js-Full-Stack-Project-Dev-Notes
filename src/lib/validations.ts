import { z } from "zod";

export const createNoteSchema = z.object({
    title: z
        .string()
        .min(1, "Title is required")
        .max(100, "Title too long"),
    description: z
        .string()
        .min(1, "Description is required")
        .max(2000, "Description too long"),
    category: z.enum(["personal", "work", "study", "idea", "other"]),
    status: z.enum(["active", "completed", "archived"]),
});

export const updateNoteSchema = createNoteSchema.partial();

export type CreateNoteSchema = z.infer<typeof createNoteSchema>;
export type UpdateNoteSchema = z.infer<typeof updateNoteSchema>;