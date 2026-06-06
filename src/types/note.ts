export type NoteStatus = "active" | "completed" | "archived";
export type NoteCategory = "personal" | "work" | "study" | "idea" | "other";

export interface INote {
    _id: string;
    title: string;
    description: string;
    category: NoteCategory;
    status: NoteStatus;
    createdAt: string;
    updatedAt: string;
}

export interface CreateNoteInput {
    title: string;
    description: string;
    category: NoteCategory;
    status: NoteStatus;
}

export type UpdateNoteInput = Partial<CreateNoteInput>;

export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}