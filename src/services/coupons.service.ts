import api from '@/lib/api'
import { Coupon, ListResponse } from '@/types'

export async function getCoupons(page = 1, limit = 20): Promise<ListResponse<Coupon>> {
  const { data } = await api.get<ListResponse<Coupon>>('/admin/coupons', { params: { page, limit } })
  return data
}

export async function createCoupon(body: Partial<Coupon>): Promise<Coupon> {
  const { data } = await api.post<Coupon>('/admin/coupons', body)
  return data
}

export async function toggleCoupon(id: string, is_active: boolean): Promise<void> {
  await api.put(`/admin/coupons/${id}/toggle`, { is_active })
}
