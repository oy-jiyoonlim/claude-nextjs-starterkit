import { createSuccessResponse } from "@/lib/utils"

export async function GET() {
  return createSuccessResponse({
    status: "ok",
    uptime: process.uptime(),
  })
}
