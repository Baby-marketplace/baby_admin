import api from '@/lib/api'
import { DashboardStats } from '@/types'

export async function getDashboardStats(): Promise<DashboardStats> {
  const { data } = await api.get<DashboardStats>('/admin/dashboard/stats')
  return data
}
