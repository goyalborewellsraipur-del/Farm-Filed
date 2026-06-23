'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { Package, Grid3x3, ImagePlay, Settings2, ArrowRight } from 'lucide-react'

export default function Dashboard() {
  const [counts, setCounts] = useState({ cats: 0, prods: 0, slides: 0 })
  useEffect(() => {
    Promise.all([
      supabase.from('categories').select('id', { count: 'exact', head: true }),
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('hero_slides').select('id', { count: 'exact', head: true }),
    ]).then(([c, p, s]) => setCounts({ cats: c.count || 0, prods: p.count || 0, slides: s.count || 0 }))
  }, [])

  const cards = [
    { label: 'Categories', value: counts.cats, icon: <Grid3x3 size={22} />, href: '/admin/categories', color: '#15803d' },
    { label: 'Products', value: counts.prods, icon: <Package size={22} />, href: '/admin/products', color: '#d97706' },
    { label: 'Hero Slides', value: counts.slides, icon: <ImagePlay size={22} />, href: '/admin/hero', color: '#7c3aed' },
    { label: 'Site Settings', value: '—', icon: <Settings2 size={22} />, href: '/admin/contact', color: '#0891b2' },
  ]

  const actions = [
    { label: 'Manage Categories', desc: 'Add, edit or delete product categories', href: '/admin/categories' },
    { label: 'Manage Products', desc: 'Add products with images & details', href: '/admin/products' },
    { label: 'Update Hero Banner', desc: 'Change homepage slider images & text', href: '/admin/hero' },
    { label: 'Site Settings', desc: 'Update phone, email, address, logo, map', href: '/admin/contact' },
  ]

  return (
    <div className="space-y-8">
      <div className="rounded-2xl p-7 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #052e16, #15803d)' }}>
        <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/5"></div>
        <p className="text-2xl font-black mb-1">Welcome to Farm Field Admin 🌾</p>
        <p className="text-green-200 text-sm mb-5">All changes go live on the website instantly via Supabase Realtime.</p>
        <a href="/" target="_blank" className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all">
          View Live Website <ArrowRight size={15} />
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <Link key={i} href={c.href} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all group">
            <div className="inline-flex p-2.5 rounded-xl mb-3" style={{ background: `${c.color}15`, color: c.color }}>{c.icon}</div>
            <p className="text-2xl font-black text-gray-900">{c.value}</p>
            <p className="text-gray-500 text-sm mt-0.5">{c.label}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <h3 className="font-bold text-gray-900 mb-5">Quick Actions</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {actions.map((a, i) => (
            <Link key={i} href={a.href} className="flex items-center gap-4 p-4 rounded-xl border-2 border-gray-100 hover:border-green-500 hover:bg-green-50 transition-all group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ background: '#15803d' }}>{i + 1}</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm group-hover:text-green-800">{a.label}</p>
                <p className="text-gray-400 text-xs mt-0.5">{a.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
