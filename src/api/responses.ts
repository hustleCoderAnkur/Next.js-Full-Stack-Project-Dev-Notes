import { NextResponse } from "next/server";
import { ApiResponse } from "@/types/note";

export function successResponse<T>(data: T, message?: string, status = 200) {
    const body: ApiResponse<T> = { success: true, data, message };
    return NextResponse.json(body, { status });
}

export function errorResponse(error: string, status = 500) {
    const body: ApiResponse = { success: false, error };
    return NextResponse.json(body, { status });
}