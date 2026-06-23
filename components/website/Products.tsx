'use client'
import { useState } from 'react'
import { Product, Category } from '@/lib/supabase'
import { Search, Phone, Mail } from 'lucide-react'

export default function Products({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [cat, setCat] = useState<number | null>(null)
  const [q, setQ] = useState('')

  const filtered = products.filter(p =>
    (cat === null || p.category_id === cat) &&
    (!q || p.name.toLowerCase().includes(q.toLowerCase()) || p.description?.toLowerCase().includes(q.toLowerCase()))
  )

  return (
    <section id="products" className="py-24 bg-[#fafaf7]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <span className="section-label mb-5">Our Products</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-3">Agricultural Equipment & Products</h2>
          <div className="w-12 h-1 bg-amber-400 rounded mx-auto"></div>
        </div>

        {/* Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-lg">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..."
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#15803d] transition-colors shadow-sm" />
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button onClick={() => setCat(null)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${cat === null ? 'bg-[#15803d] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#15803d] hover:text-[#15803d]'}`}>
            All Products
          </button>
          {categories.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${cat === c.id ? 'bg-[#15803d] text-white shadow-md' : 'bg-white text-gray-600 border border-gray-200 hover:border-[#15803d] hover:text-[#15803d]'}`}>
              {c.icon} {c.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🌾</p>
            <p className="text-lg font-semibold text-gray-500">
              {products.length === 0 ? 'Products will appear here once added from the admin panel.' : 'No products match your search.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-5">
            {filtered.map(p => (
              <div key={p.id} className="product-card group bg-white">
                <div className="relative overflow-hidden h-44 bg-gray-50">
                  {p.image_url ? (
                    <img src={p.image_url} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e: any) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
                  ) : null}
                  <div className={`${p.image_url ? 'hidden' : 'flex'} w-full h-full items-center justify-center text-5xl`}>{p.category?.icon || '🌾'}</div>
                  <div className="absolute top-2.5 right-2.5">
                    <span className="badge-gold">Best Price</span>
                  </div>
                </div>
                <div className="p-3.5">
                  <h3 className="font-semibold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">{p.name}</h3>
                  {p.description && <p className="text-gray-400 text-xs line-clamp-2 mb-2">{p.description}</p>}
                  {p.category && (
                    <span className="text-[11px] font-medium text-[#15803d] bg-green-50 px-2 py-0.5 rounded-full">{p.category.name}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-14 text-center">
          <p className="text-gray-500 mb-5">Can't find what you need? Contact us for custom requirements.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:8982970994" className="inline-flex items-center gap-2 bg-[#15803d] text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#14532d] transition-all">
              <Phone size={16} /> Call: 8982970994
            </a>
            <a href="mailto:info@farmfield.in" className="inline-flex items-center gap-2 border-2 border-[#15803d] text-[#15803d] px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-[#15803d] hover:text-white transition-all">
              <Mail size={16} /> Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
