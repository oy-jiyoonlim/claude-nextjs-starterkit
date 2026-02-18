export interface ApiResponse<T> {
  success: boolean
  data: T | null
  error: ApiError | null
  timestamp: string
}

export interface ApiError {
  code: string
  message: string
}

export interface CreateUserDto {
  name: string
  email: string
}

export interface UserResponseDto {
  id: string
  name: string
  email: string
  createdAt: string
}
