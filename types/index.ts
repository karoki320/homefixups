export type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  sort_order: number
}

export type Product = {
  id: string
  name: string
  slug: string
  description: string | null
  category_id: string | null
  category?: Category
  price: number
  original_price: number | null
  sku: string
  stock: number
  images: string[]
  specifications: Record<string, string>
  features: string[]
  tags: string[]
  is_featured: boolean
  is_new: boolean
  is_active: boolean
  avg_rating?: number
  review_count?: number
  created_at: string
}

export type Profile = {
  id: string
  name: string
  email: string
  phone: string | null
  role: 'customer' | 'admin' | 'staff'
  avatar_url: string | null
  created_at: string
}

export type Address = {
  id: string
  user_id: string
  full_name: string
  phone: string
  address_line1: string
  area: string
  city: string
  is_default: boolean
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
export type PaymentStatus = 'pending' | 'paid' | 'refunded' | 'failed'
export type PaymentMethod = 'mpesa' | 'card' | 'bank_transfer'

export type Order = {
  id: string
  order_number: string
  user_id: string
  profile?: Profile
  status: OrderStatus
  payment_status: PaymentStatus
  payment_method: PaymentMethod | null
  subtotal: number
  shipping_fee: number
  discount_amount: number
  total: number
  shipping_address: {
    full_name: string
    phone: string
    address_line1: string
    area: string
    city: string
  }
  notes: string | null
  items?: OrderItem[]
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  product?: Product
  product_name: string
  product_sku: string
  quantity: number
  unit_price: number
  total_price: number
}

export type Review = {
  id: string
  product_id: string
  user_id: string
  profile?: Profile
  rating: number
  title: string | null
  body: string | null
  is_approved: boolean
  created_at: string
}

export type Promotion = {
  id: string
  code: string | null
  name: string
  type: 'percentage' | 'fixed' | 'free_shipping'
  value: number
  min_order_amount: number
  max_uses: number | null
  used_count: number
  is_active: boolean
  expires_at: string | null
  created_at: string
}

export type CartItem = {
  product: Product
  quantity: number
}

export type BlogPost = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  body: string | null
  content: string | null
  author_id: string | null
  cover_image: string | null
  category: string | null
  tags: string[]
  is_published: boolean
  published_at: string | null
  view_count: number
  created_at: string
}
