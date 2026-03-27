import { NextResponse } from "next/server";

import type { ApiResponse } from "@/types";

export function ok<T>(data: T, status = 200) {
  return NextResponse.json<ApiResponse<T>>({ success: true, data }, { status });
}

export function err(error: string, status = 400) {
  return NextResponse.json<ApiResponse>({ success: false, error }, { status });
}
