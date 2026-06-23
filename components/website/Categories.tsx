'use client'
import { Category } from '@/lib/supabase'
import { useEffect, useRef, useState } from 'react'

const defaults: Category[] = [
  { id: 1, name: 'Agricultural Tools', icon: '🔧', description: 'Hand tools & equipment', order_index: 1, created_at: '' },
  { id: 2, name: 'Nursery Inputs', icon: '🌱', description: 'Crop film, harvesters', order_index: 2, created_at: '' },
  { id: 3, name: 'Garden Tools', icon: '🌿', description: 'Brush & backpack cutters', order_index: 3, created_at: '' },
  { id: 4, name: 'Seeder / Transplanter', icon: '🌾', description: 'Planting devices', order_index: 4, created_at: '' },
  { id: 5, name: 'Accessories', icon: '📦', description: 'Tarpaulin, mulch, nets', order_index: 5, created_at: '' },
  { id: 6, name: 'Irrigation', icon: '💧', description: 'Pipes, pumps, drip kits', order_index: 6, created_at: '' },
  { id: 7, name: 'Implements', icon: '⚙️', description: 'Sprayers & tillers', order_index: 7, created_at: '' },
  { id: 8, name: 'Land Preparation', icon: '🚜', description: 'Plows, harrows, levelers', order_index: 8, created_at: '' },
  { id: 9, name: 'Planting Equipment', icon: '🌻', description: 'Seed drills & planters', order_index: 9, created_at: '' },
  { id: 10, name: 'Harvesting', icon: '🏗️', description: 'Harvesters & reapers', order_index: 10, created_at: '' },
  { id: 11, name: 'Crop Protection', icon: '🛡️', description: 'Protection solutions', order_index: 11, created_at: '' },
  { id: 12, name: 'Monitoring', icon: '📡', description: 'Smart farm devices', order_index: 12, created_at: '' },
  { id: 13, name: 'Post Harvesting', icon: '🗃️', description: 'Post harvest tools', order_index: 13, created_at: '' },
  { id: 14, name: 'Greenhouse & Indoor', icon: '🏡', description: 'Greenhouse equipment', order_index: 14, created_at: '' },
  { id: 15, name: 'Fertilizers & Chemicals', icon: '🧪', description: 'Spreaders & applicators', order_index: 15, created_at: '' },
  { id: 16, name: 'Farmers Safety', icon: '⛑️', description: 'PPE & safety gear', order_index: 16, created_at: '' },
  { id: 17, name: 'Farming Products', icon: '🌽', description: 'Seeds & chemicals', order_index: 17, created_at: '' },
  { id: 18, name: 'Advanced Irrigation', icon: '💦', description: 'Drip & sprinkler systems', order_index: 18, created_at: '' },
]

export default function Categories({ categories }: { categories: Category[] }) {
  const list = categories.length ? categories : defaults
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label mb-5">Product Categories</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-3">Everything a Farmer Needs</h2>
          <div className="w-12 h-1 bg-amber-400 rounded mx-auto mb-4"></div>
          <p className="text-gray-500 text-base max-w-xl mx-auto">From basic tools to advanced machinery — 18 categories, 500+ products under one roof</p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
          {list.map((cat, i) => (
            <a key={cat.id} href="#products"
              className={`card-elevated p-4 text-center group cursor-pointer transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${Math.min(i * 40, 500)}ms` }}>
              <div className="text-3xl mb-2.5 group-hover:scale-110 transition-transform duration-200">{cat.icon || '🌾'}</div>
              <p className="text-xs font-semibold text-gray-800 group-hover:text-[#15803d] transition-colors leading-tight">{cat.name}</p>
            </a>
          ))}
        </div>

        {/* CTA banner */}
        <div className={`mt-14 rounded-3xl overflow-hidden relative transition-all duration-700 delay-300 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ background: 'linear-gradient(135deg, #052e16 0%, #14532d 50%, #15803d 100%)' }}>
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #fbbf24 0%, transparent 60%)' }} />
          <div className="relative px-8 py-10 md:flex items-center justify-between gap-8">
            <div>
              <p className="text-amber-400 font-bold text-sm mb-2 uppercase tracking-wider">⭐ Best Price Available</p>
              <h3 className="text-2xl md:text-3xl font-black text-white">Bulk Orders & Dealer Enquiries Welcome</h3>
              <p className="text-green-200 mt-1 text-sm">Special rates for large orders across all categories</p>
            </div>
            <div className="flex gap-3 mt-6 md:mt-0 flex-shrink-0">
              <a href="tel:8982970994" className="bg-amber-500 hover:bg-amber-400 text-white px-7 py-3.5 rounded-full font-bold text-sm transition-all whitespace-nowrap">
                📞 Call Now
              </a>
              <a href="#contact" className="border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-all whitespace-nowrap">
                Get Quote
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
