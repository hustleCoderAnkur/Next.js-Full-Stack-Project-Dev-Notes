import { connectDB } from "@/lib/db";
import Note from "@/models/Note";
import { CreateNoteInput, UpdateNoteInput } from "@/types/note";

export async function getAllNotes() {
    await connectDB();
    return Note.find({}).sort({ createdAt: -1 }).lean();
}

export async function getNoteById(id: string) {
    await connectDB();
    return Note.findById(id).lean();
}

export async function createNote(data: CreateNoteInput) {
    await connectDB();
    const note = new Note(data);
    return note.save();
}

export async function updateNote(id: string, data: UpdateNoteInput) {
    await connectDB();
    return Note.findByIdAndUpdate(id, data, { new: true, runValidators: true }).lean();
}

export async function deleteNote(id: string) {
    await connectDB();
    return Note.findByIdAndDelete(id).lean();
}

export async function getNoteStats() {
    await connectDB();
    const [total, active, completed, archived] = await Promise.all([
        Note.countDocuments(),
        Note.countDocuments({ status: "active" }),
        Note.countDocuments({ status: "completed" }),
        Note.countDocuments({ status: "archived" }),
    ]);
    const latest = await Note.findOne().sort({ createdAt: -1 }).lean();
    return { total, active, completed, archived, latest };
}