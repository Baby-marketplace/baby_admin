import api from '@/lib/api'
import { AuthTokens } from '@/types'

export async function login(email: string, password: string): Promise<AuthTokens> {
  const { data } = await api.post<AuthTokens>('/auth/login', { email, password })
  return data
}

export async function logout(refreshToken: string) {
  await api.post('/auth/logout', { refresh_token: refreshToken })
}
