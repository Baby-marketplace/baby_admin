import api from '@/lib/api'
import { Product, ListResponse } from '@/types'

export async function getProducts(page = 1, limit = 20, approval_status?: string): Promise<ListResponse<Product>> {
  const { data } = await api.get<ListResponse<Product>>('/admin/products', {
    params: { page, limit, approval_status },
  })
  return data
}

export async function getProduct(id: string): Promise<Product> {
  const { data } = await api.get<Product>(`/admin/products/${id}`)
  return data
}

export async function approveProduct(id: string): Promise<void> {
  await api.put(`/admin/products/${id}/approval`, { approval_status: 'approved' })
}

export async function rejectProduct(id: string, reason?: string): Promise<void> {
  await api.put(`/admin/products/${id}/approval`, { approval_status: 'rejected', reason })
}
