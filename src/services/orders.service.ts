import api from '@/lib/api'
import { Order, ListResponse } from '@/types'

export async function getOrders(page = 1, limit = 20, status?: string): Promise<ListResponse<Order>> {
  const { data } = await api.get<ListResponse<Order>>('/admin/orders', {
    params: { page, limit, status },
  })
  return data
}

export async function getOrder(id: string) {
  const { data } = await api.get(`/admin/orders/${id}`)
  return data
}

export async function updateOrderStatus(id: string, status: string): Promise<void> {
  await api.put(`/admin/orders/${id}/status`, { status })
}
