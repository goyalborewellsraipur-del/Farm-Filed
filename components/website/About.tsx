'use client'
import { SiteSettings } from '@/lib/supabase'
import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

function useInView() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.15 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return { ref, visible }
}

export default function About({ settings }: { settings: SiteSettings | null }) {
  const { ref, visible } = useInView()
  const points = ['Wide range of 500+ agricultural products','Irrigation, harvesting, planting & more','Best price for farmers, dealers & bulk buyers','Serving all districts of Chhattisgarh','Genuine products with manufacturer warranty','Expert guidance for right equipment selection']

  return (
    <section id="about" className="py-24 bg-[#fafaf7]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Images */}
          <div className={`relative transition-all duration-700 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <img src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&q=80" alt="Farming" className="w-full h-52 object-cover rounded-2xl shadow-md" />
                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&q=80" alt="Farm equipment" className="w-full h-36 object-cover rounded-2xl shadow-md" />
              </div>
              <div className="space-y-3 mt-8">
                <img src="https://images.unsplash.com/photo-1560493676-04071c5f467b?w=500&q=80" alt="Irrigation" className="w-full h-36 object-cover rounded-2xl shadow-md" />
                <img src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=500&q=80" alt="Fields" className="w-full h-52 object-cover rounded-2xl shadow-md" />
              </div>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#14532d] text-white px-8 py-4 rounded-2xl shadow-xl text-center whitespace-nowrap">
              <p className="text-amber-400 text-3xl font-black">10+</p>
              <p className="text-green-200 text-xs font-medium mt-0.5">Years of Excellence</p>
            </div>
          </div>

          {/* Text */}
          <div className={`transition-all duration-700 delay-150 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <span className="section-label mb-5 inline-flex">About Farm Field</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-2">
              Trusted Agricultural
            </h2>
            <h3 className="font-display text-3xl font-black text-[#15803d] mb-5">Partner Since Day One</h3>
            <div className="w-12 h-1 bg-amber-400 rounded mb-6"></div>

            <p className="text-gray-600 text-base leading-relaxed mb-8">
              {settings?.about_text || 'Farm Field offers a wide range of agricultural equipment, irrigation products, farming tools, crop protection solutions, greenhouse materials, safety equipment and farming products for modern agriculture. We focus on quality products, broad product range and Best Price Available for farmers, dealers and bulk buyers across Chhattisgarh.'}
            </p>

            <ul className="space-y-3 mb-8">
              {points.map((p, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-700 text-sm">
                  <CheckCircle2 size={18} className="text-[#15803d] flex-shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="flex gap-4">
              <a href="#products" className="bg-[#15803d] hover:bg-[#14532d] text-white px-6 py-3 rounded-full font-semibold text-sm transition-all">
                View Products
              </a>
              <a href="#contact" className="border-2 border-[#15803d] text-[#15803d] hover:bg-[#15803d] hover:text-white px-6 py-3 rounded-full font-semibold text-sm transition-all">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
