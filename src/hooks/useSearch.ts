"use client";

import { useState, useMemo } from "react";
import { INote } from "@/types/note";

export function useSearch(notes: INote[]) {
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const filtered = useMemo(() => {
        return notes.filter((note) => {
            const matchesQuery =
                note.title.toLowerCase().includes(query.toLowerCase()) ||
                note.description.toLowerCase().includes(query.toLowerCase());
            const matchesStatus =
                statusFilter === "all" || note.status === statusFilter;
            return matchesQuery && matchesStatus;
        });
    }, [notes, query, statusFilter]);

    return { query, setQuery, statusFilter, setStatusFilter, filtered };
}