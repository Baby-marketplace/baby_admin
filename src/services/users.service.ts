import api from '@/lib/api'
import { User, ListResponse } from '@/types'

export async function getUsers(page = 1, limit = 20, search?: string): Promise<ListResponse<User>> {
  const { data } = await api.get<ListResponse<User>>('/admin/users', {
    params: { page, limit, q: search },
  })
  return data
}

export async function getUser(id: string): Promise<User> {
  const { data } = await api.get<User>(`/admin/users/${id}`)
  return data
}

export async function updateUserStatus(id: string, status: string): Promise<void> {
  await api.put(`/admin/users/${id}/status`, { status })
}
