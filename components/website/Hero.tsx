'use client'
import { useState, useEffect, useRef } from 'react'
import { HeroSlide, SiteSettings } from '@/lib/supabase'
import { Phone, MessageCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'

const fallback = [{
  id: 1, title: 'Agricultural Equipment & Products', subtitle: 'Complete range of farming tools, machines & agricultural solutions for modern farmers across Chhattisgarh.',
  image_url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=90',
  cta_text: 'Explore Products', cta_link: '#products', order_index: 1, is_active: true, created_at: '',
}]

export default function Hero({ slides, settings }: { slides: HeroSlide[]; settings: SiteSettings | null }) {
  const list = slides.length ? slides : fallback
  const [cur, setCur] = useState(0)
  const [animating, setAnimating] = useState(false)
  const timerRef = useRef<NodeJS.Timeout>()

  const phone = settings?.phone || '8982970994'

  function goTo(i: number) {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setCur(i); setAnimating(false) }, 400)
  }

  useEffect(() => {
    if (list.length <= 1) return
    timerRef.current = setInterval(() => goTo((cur + 1) % list.length), 6000)
    return () => clearInterval(timerRef.current)
  }, [cur, list.length])

  const slide = list[cur]

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0">
        <img key={slide.id} src={slide.image_url || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=90'}
          alt="" className={`w-full h-full object-cover transition-opacity duration-700 ${animating ? 'opacity-0' : 'opacity-100'}`}
          onError={(e: any) => { e.target.src = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=90' }} />
        <div className="hero-overlay absolute inset-0" />
        {/* Decorative diagonal line */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '30px 30px' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full py-24">
        <div className="max-w-2xl">
          {/* Tag */}
          <div className={`inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-amber-300 text-sm font-semibold mb-7 transition-all duration-500 ${animating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Best Price Available — Raipur, Chhattisgarh
          </div>

          {/* Headline */}
          <h1 className={`font-display text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6 transition-all duration-500 delay-75 ${animating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`}>
            {slide.title || 'Agricultural Equipment'}
            <br /><span className="text-amber-400">& Products</span>
          </h1>

          <p className={`text-green-100 text-lg md:text-xl leading-relaxed mb-10 max-w-xl transition-all duration-500 delay-100 ${animating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`}>
            {slide.subtitle || 'Complete range of farming tools, machines & agricultural solutions for modern farmers across Chhattisgarh.'}
          </p>

          {/* Buttons */}
          <div className={`flex flex-wrap gap-4 transition-all duration-500 delay-150 ${animating ? 'opacity-0 translate-y-6' : 'opacity-100 translate-y-0'}`}>
            <a href={slide.cta_link || '#products'}
              className="group flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white px-7 py-4 rounded-full font-bold text-base shadow-lg hover:shadow-amber-500/30 hover:shadow-2xl transition-all duration-200">
              {slide.cta_text || 'Explore Products'}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={`tel:${phone}`}
              className="flex items-center gap-2 glass text-white border border-white/30 px-7 py-4 rounded-full font-semibold text-base hover:bg-white/20 transition-all duration-200">
              <Phone size={18} /> {phone}
            </a>
          </div>

          {/* Stats */}
          <div className={`grid grid-cols-4 gap-6 mt-14 pt-10 border-t border-white/15 transition-all duration-500 delay-200 ${animating ? 'opacity-0' : 'opacity-100'}`}>
            {[['18+','Categories'],['500+','Products'],['1000+','Farmers'],['10+','Years']].map(([n, l]) => (
              <div key={l}>
                <p className="text-3xl font-black text-amber-400">{n}</p>
                <p className="text-green-200 text-xs mt-0.5 font-medium">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide controls */}
      {list.length > 1 && (
        <>
          <button onClick={() => goTo((cur - 1 + list.length) % list.length)} className="absolute left-5 top-1/2 -translate-y-1/2 z-20 glass text-white w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/30 transition-all"><ChevronLeft size={22} /></button>
          <button onClick={() => goTo((cur + 1) % list.length)} className="absolute right-5 top-1/2 -translate-y-1/2 z-20 glass text-white w-11 h-11 rounded-full flex items-center justify-center hover:bg-white/30 transition-all"><ChevronRight size={22} /></button>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {list.map((_, i) => <button key={i} onClick={() => goTo(i)} className={`rounded-full transition-all duration-300 ${i === cur ? 'bg-amber-400 w-8 h-2.5' : 'bg-white/40 w-2.5 h-2.5 hover:bg-white/70'}`} />)}
          </div>
        </>
      )}

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:flex flex-col items-center gap-2 text-white/40 text-xs">
        <div className="w-px h-16 bg-gradient-to-b from-transparent to-white/40"></div>
        <span className="rotate-90 tracking-widest">SCROLL</span>
      </div>
    </section>
  )
}
