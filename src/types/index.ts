export interface User {
  id: string
  first_name: string
  last_name: string
  phone: string | null
  email: string | null
  role: string
  status: string
  created_at: string
  updated_at: string
}

export interface Seller {
  id: string
  owner_id: string
  name: string
  slug: string
  inn: string | null
  legal_name: string | null
  description: string | null
  logo_url: string | null
  status: string
  commission_rate: number
  created_at: string
  updated_at: string
}

export interface Category {
  id: string
  parent_id: string | null
  name: string
  slug: string
  level: number
  sort_order: number
  is_active: boolean
}

export interface Brand {
  id: string
  name: string
  slug: string
  logo: string | null
}

export interface Product {
  id: string
  seller_id: string
  brand_id: string | null
  category_id: string
  title: string
  slug: string
  description: string | null
  status: string
  approval_status: string
  age_group: string | null
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  order_number: string
  status: string
  subtotal: number
  discount_amount: number
  delivery_amount: number
  total_amount: number
  coupon_code: string | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Review {
  id: string
  user_id: string
  product_id: string
  rating: number
  comment: string | null
  is_verified: boolean
  is_approved: boolean
  helpful_count: number
  created_at: string
  updated_at: string
}

export interface Coupon {
  id: string
  seller_id: string | null
  code: string
  type: string
  value: number
  min_order_amount: number | null
  max_uses: number | null
  uses_count: number
  max_uses_per_user: number
  is_active: boolean
  start_at: string | null
  end_at: string | null
  created_at: string
}

export interface DashboardStats {
  total_customers: number
  total_sellers: number
  total_products: number
  total_orders: number
  total_revenue: number
  pending_sellers: number
  pending_products: number
}

export interface ListResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
  token_type: string
  expires_in: number
  user: User
}
