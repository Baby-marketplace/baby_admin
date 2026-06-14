import api from '@/lib/api'
import { Seller, ListResponse } from '@/types'

export async function getSellers(page = 1, limit = 20): Promise<ListResponse<Seller>> {
  const { data } = await api.get<ListResponse<Seller>>('/admin/sellers', { params: { page, limit } })
  return data
}

export async function getSeller(id: string): Promise<Seller> {
  const { data } = await api.get<Seller>(`/admin/sellers/${id}`)
  return data
}

export async function updateSellerStatus(id: string, status: string): Promise<void> {
  await api.put(`/admin/sellers/${id}/status`, { status })
}

export async function updateSellerCommission(id: string, commission_rate: number): Promise<void> {
  await api.put(`/admin/sellers/${id}/commission`, { commission_rate })
}
