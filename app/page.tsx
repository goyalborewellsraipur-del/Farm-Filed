'use client'
import { useEffect, useState } from 'react'
import { supabase, Category, Product, HeroSlide, SiteSettings } from '@/lib/supabase'
import Navbar from '@/components/website/Navbar'
import Hero from '@/components/website/Hero'
import Marquee from '@/components/website/Marquee'
import About from '@/components/website/About'
import Categories from '@/components/website/Categories'
import Products from '@/components/website/Products'
import WhyUs from '@/components/website/WhyUs'
import Contact from '@/components/website/Contact'
import Footer from '@/components/website/Footer'
import WhatsAppButton from '@/components/website/WhatsAppButton'

export default function Home() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [slides, setSlides] = useState<HeroSlide[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    load()
    const subs = [
      supabase.channel('rt:settings').on('postgres_changes', { event: '*', schema: 'public', table: 'site_settings' }, () => fetchSettings()).subscribe(),
      supabase.channel('rt:slides').on('postgres_changes', { event: '*', schema: 'public', table: 'hero_slides' }, () => fetchSlides()).subscribe(),
      supabase.channel('rt:cats').on('postgres_changes', { event: '*', schema: 'public', table: 'categories' }, () => fetchCategories()).subscribe(),
      supabase.channel('rt:prods').on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => fetchProducts()).subscribe(),
    ]
    return () => { subs.forEach(s => supabase.removeChannel(s)) }
  }, [])

  async function fetchSettings() { const { data } = await supabase.from('site_settings').select('*').single(); if (data) setSettings(data) }
  async function fetchSlides() { const { data } = await supabase.from('hero_slides').select('*').eq('is_active', true).order('order_index'); if (data) setSlides(data) }
  async function fetchCategories() { const { data } = await supabase.from('categories').select('*').order('order_index'); if (data) setCategories(data) }
  async function fetchProducts() { const { data } = await supabase.from('products').select('*, category:categories(*)').order('order_index'); if (data) setProducts(data) }

  async function load() {
    await Promise.all([fetchSettings(), fetchSlides(), fetchCategories(), fetchProducts()])
    setReady(true)
  }

  if (!ready) return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-[#052e16] z-50">
      <div className="text-center">
        <p className="text-3xl font-black italic text-white mb-2">FARM<span className="text-amber-400">FIELD</span></p>
        <p className="text-green-300 text-sm mb-6">Powering Farms. Enriching Lives.</p>
        <div className="spinner mx-auto"></div>
      </div>
    </div>
  )

  return (
    <>
      <Navbar settings={settings} />
      <Hero slides={slides} settings={settings} />
      <Marquee />
      <About settings={settings} />
      <Categories categories={categories} />
      <Products products={products} categories={categories} />
      <WhyUs />
      <Contact settings={settings} />
      <Footer settings={settings} categories={categories} />
      <WhatsAppButton phone={settings?.whatsapp || settings?.phone || '8982970994'} />
    </>
  )
}
