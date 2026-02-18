import { clsx, type ClassValue } from "clsx"
import { NextResponse } from "next/server"
import { twMerge } from "tailwind-merge"

import { type ApiResponse } from "@/types/api"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function createSuccessResponse<T>(data: T, status = 200) {
  const body: ApiResponse<T> = {
    success: true,
    data,
    error: null,
    timestamp: new Date().toISOString(),
  }
  return NextResponse.json(body, { status })
}

export function createErrorResponse(code: string, message: string, status = 400) {
  const body: ApiResponse<null> = {
    success: false,
    data: null,
    error: { code, message },
    timestamp: new Date().toISOString(),
  }
  return NextResponse.json(body, { status })
}
