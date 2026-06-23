import { createClient } from '@supabase/supabase-js'

// Supabase project keys (hardcoded — no environment variables needed)
const supabaseUrl = 'https://qmjsccxekduitbhvsytf.supabase.co'
const supabaseAnonKey = 'sb_publishable_Jep_T2DOGYJFvhAQ9ep88g_7aP0B-UA'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface Category {
  id: number; name: string; icon: string; description: string; order_index: number; created_at: string
}
export interface Product {
  id: number; category_id: number; name: string; description: string; image_url: string; order_index: number; created_at: string; category?: Category
}
export interface HeroSlide {
  id: number; title: string; subtitle: string; image_url: string; cta_text: string; cta_link: string; order_index: number; is_active: boolean; created_at: string
}
export interface SiteSettings {
  id: number; company_name: string; tagline: string; about_text: string; phone: string; whatsapp: string; email: string; address: string; website: string; logo_url: string; facebook_url: string; instagram_url: string; youtube_url: string; map_embed_url: string; updated_at: string
}
