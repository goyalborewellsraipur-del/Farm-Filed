'use client'
import { useEffect, useRef, useState } from 'react'
import { Award, IndianRupee, Truck, Headphones, ShieldCheck, Leaf } from 'lucide-react'

const features = [
  { icon: <Award size={28} />, title: 'Premium Quality', desc: 'All products sourced from trusted manufacturers with quality assurance and warranty support.', color: 'text-amber-600 bg-amber-50' },
  { icon: <IndianRupee size={28} />, title: 'Best Price Guaranteed', desc: 'Competitive pricing for farmers, dealers and bulk buyers. Special rates for large orders.', color: 'text-green-700 bg-green-50' },
  { icon: <Leaf size={28} />, title: '500+ Products', desc: '18 categories covering everything for modern agriculture — tools to advanced machinery.', color: 'text-emerald-700 bg-emerald-50' },
  { icon: <Truck size={28} />, title: 'Pan C.G. Delivery', desc: 'We deliver agricultural equipment across all districts of Chhattisgarh efficiently.', color: 'text-blue-700 bg-blue-50' },
  { icon: <Headphones size={28} />, title: 'Expert Support', desc: 'Our agricultural experts guide you in choosing the right equipment for your specific needs.', color: 'text-purple-700 bg-purple-50' },
  { icon: <ShieldCheck size={28} />, title: '100% Genuine', desc: 'All products are 100% genuine with manufacturer warranty. Zero compromise on authenticity.', color: 'text-rose-700 bg-rose-50' },
]

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true) }, { threshold: 0.1 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="why-us" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className={`text-center mb-14 transition-all duration-700 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="section-label mb-5">Why Choose Us</span>
          <h2 className="font-display text-4xl md:text-5xl font-black text-gray-900 mt-4 mb-3">Powering Farms.<br /><span className="text-[#15803d]">Enriching Lives.</span></h2>
          <div className="w-12 h-1 bg-amber-400 rounded mx-auto mb-4"></div>
          <p className="text-gray-500 text-base max-w-xl mx-auto">Trusted by thousands of farmers across Chhattisgarh for quality agricultural solutions</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div key={i} className={`card-elevated p-7 transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 80}ms` }}>
              <div className={`inline-flex p-3.5 rounded-2xl ${f.color} mb-5`}>{f.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className={`mt-16 rounded-3xl p-10 text-center transition-all duration-700 delay-300 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ background: 'linear-gradient(135deg, #052e16, #14532d)' }}>
          <p className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-3">🌿 Our Tagline</p>
          <h3 className="text-3xl md:text-4xl font-black text-white mb-2">Powering Farms. Enriching Lives.</h3>
          <p className="text-green-300 mb-7">Farm Field — Beside Summet City of Dreams, Kachna, Raipur, C.G.</p>
          <a href="tel:8982970994" className="inline-block bg-amber-500 hover:bg-amber-400 text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg">
            📞 8982970994
          </a>
        </div>
      </div>
    </section>
  )
}
