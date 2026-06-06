"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { deleteNoteAction } from "@/actions/delete-note";

export default function DeleteDialog({ id }: { id: string }) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleDelete() {
        setLoading(true);
        await deleteNoteAction(id);
        setLoading(false);
    }

    return (
        <>
            <Button variant="danger" onClick={() => setOpen(true)}>Delete</Button>

            {open && (
                <div
                    style={{
                        position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)",
                        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
                    }}
                    onClick={() => setOpen(false)}
                >
                    <div
                        style={{
                            background: "var(--bg-card)", border: "1px solid var(--border)",
                            borderRadius: "20px", padding: "32px", maxWidth: "400px", width: "90%",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 style={{ fontSize: "18px", fontWeight: "700", marginBottom: "12px" }}>Delete Note ?</h2>
                        <p style={{ fontSize: "14px", color: "var(--text-secondary)", marginBottom: "24px" }}>
                            This action cannot be undone. The note will be permanently deleted
                        </p>
                        <div style={{ display: "flex", gap: "12px" }}>
                            <Button variant="danger" loading={loading} onClick={handleDelete}>
                                Yes, Delete
                            </Button>
                            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}