"use client";

import React, { CSSProperties, useActionState } from "react";
import Link from "next/link";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { INote } from "@/types/note";

type FormState = {
    success: boolean;
    errors?: Record<string, string[]>;
};

interface NoteFormProps {
    note?: INote;
    action: (formData: FormData) => Promise<FormState | undefined>;
}

const initialState: FormState = {
    success: false,
    errors: {},
};

export default function NoteForm({ note, action }: NoteFormProps) {
    const [state, formAction, isPending] = useActionState(
        async (
            prevState: FormState,
            formData: FormData
        ): Promise<FormState> => {
            const result = await action(formData);

            return result ?? prevState;
        },
        initialState
    );

    const selectStyle: CSSProperties = {
        width: "100%",
        background: "var(--bg-secondary)",
        border: "1px solid var(--border)",
        borderRadius: "12px",
        padding: "12px 16px",
        fontSize: "14px",
        color: "var(--text-primary)",
        outline: "none",
    };

    return (
        <Card style={{ maxWidth: "680px" }}>
            <form
                action={formAction}
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                }}
            >
                <Input
                    label="Title"
                    name="title"
                    placeholder="Note title..."
                    defaultValue={note?.title}
                    error={state.errors?.title?.[0]}
                />

                <Input
                    label="Description"
                    name="description"
                    multiline
                    rows={5}
                    placeholder="Write your note..."
                    defaultValue={note?.description}
                    error={state.errors?.description?.[0]}
                />

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "16px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                        }}
                    >
                        <label
                            style={{
                                fontSize: "12px",
                                fontWeight: "600",
                                color: "var(--text-secondary)",
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                            }}
                        >
                            Category
                        </label>

                        <select
                            name="category"
                            defaultValue={note?.category ?? "personal"}
                            style={selectStyle}
                        >
                            {["personal", "work", "study", "idea", "other"].map(
                                (c) => (
                                    <option key={c} value={c}>
                                        {c.charAt(0).toUpperCase() + c.slice(1)}
                                    </option>
                                )
                            )}
                        </select>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                        }}
                    >
                        <label
                            style={{
                                fontSize: "12px",
                                fontWeight: "600",
                                color: "var(--text-secondary)",
                                textTransform: "uppercase",
                                letterSpacing: "0.5px",
                            }}
                        >
                            Status
                        </label>

                        <select
                            name="status"
                            defaultValue={note?.status ?? "active"}
                            style={selectStyle}
                        >
                            {["active", "completed", "archived"].map((s) => (
                                <option key={s} value={s}>
                                    {s.charAt(0).toUpperCase() + s.slice(1)}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                        paddingTop: "8px",
                    }}
                >
                    <Button type="submit" loading={isPending}>
                        {note ? "Update Note" : "Create Note"}
                    </Button>

                    <Link href={note ? `/notes/${note._id}` : "/notes"}>
                        <Button type="button" variant="ghost">
                            Cancel
                        </Button>
                    </Link>
                </div>
            </form>
        </Card>
    );
}