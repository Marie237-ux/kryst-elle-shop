import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://your-project-url.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Product {
  id: string
  name: string
  price: number
  description: string
  category: string
  country: string
  laboratory: string
  image_url: string
  created_at: string
  rating?: number
  reviews?: number
  in_stock?: boolean
}

export interface CartItem extends Product {
  quantity: number
}
