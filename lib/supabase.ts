import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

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
