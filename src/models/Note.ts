import mongoose, { Schema, Document, Model } from "mongoose";
import { NoteStatus, NoteCategory } from "@/types/note";

export interface INoteDocument extends Document {
    title: string;
    description: string;
    category: NoteCategory;
    status: NoteStatus;
    createdAt: Date;
    updatedAt: Date;
}

const NoteSchema = new Schema<INoteDocument>(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            maxlength: [100, "Title cannot exceed 100 characters"],
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            maxlength: [2000, "Description cannot exceed 2000 characters"],
        },
        category: {
            type: String,
            enum: ["personal", "work", "study", "idea", "other"],
            default: "personal",
        },
        status: {
            type: String,
            enum: ["active", "completed", "archived"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

const Note: Model<INoteDocument> =
    mongoose.models.Note || mongoose.model<INoteDocument>("Note", NoteSchema);

export default Note;