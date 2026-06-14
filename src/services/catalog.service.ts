import api from '@/lib/api'
import { Category, Brand } from '@/types'

// Categories
export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<Category[]>('/categories')
  return data
}

export async function createCategory(body: Partial<Category>): Promise<Category> {
  const { data } = await api.post<Category>('/admin/categories', body)
  return data
}

export async function updateCategory(id: string, body: Partial<Category>): Promise<Category> {
  const { data } = await api.put<Category>(`/admin/categories/${id}`, body)
  return data
}

export async function deleteCategory(id: string): Promise<void> {
  await api.delete(`/admin/categories/${id}`)
}

// Brands
export async function getBrands(page = 1, limit = 50) {
  const { data } = await api.get('/brands', { params: { page, limit } })
  return data
}

export async function createBrand(body: Partial<Brand>): Promise<Brand> {
  const { data } = await api.post<Brand>('/admin/brands', body)
  return data
}

export async function updateBrand(id: string, body: Partial<Brand>): Promise<Brand> {
  const { data } = await api.put<Brand>(`/admin/brands/${id}`, body)
  return data
}

export async function deleteBrand(id: string): Promise<void> {
  await api.delete(`/admin/brands/${id}`)
}
