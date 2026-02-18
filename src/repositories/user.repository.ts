import { type CreateUserDto, type UserResponseDto } from "@/types/api"

// 메모리 기반 임시 저장소 (실제 프로젝트에서 DB로 교체)
const users: UserResponseDto[] = [
  {
    id: "1",
    name: "홍길동",
    email: "hong@example.com",
    createdAt: new Date().toISOString(),
  },
]

export class UserRepository {
  async findAll(): Promise<UserResponseDto[]> {
    return users
  }

  async findById(id: string): Promise<UserResponseDto | undefined> {
    return users.find((user) => user.id === id)
  }

  async create(dto: CreateUserDto): Promise<UserResponseDto> {
    const newUser: UserResponseDto = {
      id: String(users.length + 1),
      name: dto.name,
      email: dto.email,
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    return newUser
  }
}
