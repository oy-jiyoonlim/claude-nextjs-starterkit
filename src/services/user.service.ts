import { type CreateUserDto, type UserResponseDto } from "@/types/api"
import { UserRepository } from "@/repositories/user.repository"

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getUsers(): Promise<UserResponseDto[]> {
    return this.userRepository.findAll()
  }

  async getUserById(id: string): Promise<UserResponseDto | undefined> {
    return this.userRepository.findById(id)
  }

  async createUser(dto: CreateUserDto): Promise<UserResponseDto> {
    return this.userRepository.create(dto)
  }
}
