import { type NextRequest } from "next/server"

import { type CreateUserDto } from "@/types/api"
import { createSuccessResponse, createErrorResponse } from "@/lib/utils"
import { UserService } from "@/services/user.service"
import { UserRepository } from "@/repositories/user.repository"

// 의존성 주입
const userRepository = new UserRepository()
const userService = new UserService(userRepository)

export async function GET() {
  try {
    const users = await userService.getUsers()
    return createSuccessResponse(users)
  } catch {
    return createErrorResponse("INTERNAL_ERROR", "사용자 목록 조회에 실패했습니다.", 500)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as CreateUserDto

    if (!body.name || !body.email) {
      return createErrorResponse("VALIDATION_ERROR", "name과 email은 필수입니다.", 400)
    }

    const user = await userService.createUser(body)
    return createSuccessResponse(user, 201)
  } catch {
    return createErrorResponse("INTERNAL_ERROR", "사용자 생성에 실패했습니다.", 500)
  }
}
