export interface loginSuccess {
  message: string
  user: UserResponse
  token: string
}

export interface UserResponse {
  name: string
  email: string
  role: string
}

export interface loginFailed {
  statusMsg: string
  message: string
}