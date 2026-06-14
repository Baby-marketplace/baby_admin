import api from '@/lib/api'
import { Review, ListResponse } from '@/types'

export async function getReviews(page = 1, limit = 20, approved?: boolean): Promise<ListResponse<Review>> {
  const { data } = await api.get<ListResponse<Review>>('/admin/reviews', {
    params: { page, limit, is_approved: approved },
  })
  return data
}

export async function approveReview(id: string): Promise<void> {
  await api.put(`/admin/reviews/${id}/approve`)
}

export async function rejectReview(id: string): Promise<void> {
  await api.put(`/admin/reviews/${id}/reject`)
}
