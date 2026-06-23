'use client'
import { useState, useEffect } from 'react'
import { SiteSettings } from '@/lib/supabase'
import { Phone, Mail, Menu, X, ChevronDown } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ settings }: { settings: SiteSettings | null }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const phone = settings?.phone || '8982970994'
  const email = settings?.email || 'info@farmfield.in'

  return (
    <>
      {/* Top strip */}
      <div className="hidden md:block bg-[#052e16] text-green-200 text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${phone}`} className="flex items-center gap-1.5 hover:text-amber-400 transition-colors duration-200">
              <Phone size={13} /> {phone}
            </a>
            <a href={`mailto:${email}`} className="flex items-center gap-1.5 hover:text-amber-400 transition-colors duration-200">
              <Mail size={13} /> {email}
            </a>
          </div>
          <span className="text-amber-400 font-semibold text-xs tracking-wide">⭐ Best Price Available for Bulk Orders</span>
        </div>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)] py-3' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">

          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 flex-shrink-0">
            {settings?.logo_url ? (
              <img src={settings.logo_url} alt={settings.company_name || 'Farm Field'} className="h-16 md:h-20 w-auto" />
            ) : (
              <span className="text-[26px] font-black italic tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                <span style={{ color: '#14532d' }}>FARM</span><span style={{ color: '#d97706' }}>FIELD</span>
              </span>
            )}
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <a key={l.href} href={l.href}
                className="animated-link px-4 py-2 text-[15px] font-medium text-gray-700 hover:text-green-800 transition-colors rounded-lg hover:bg-green-50">
                {l.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${phone}`}
              className="flex items-center gap-2 bg-[#15803d] hover:bg-[#14532d] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md">
              <Phone size={14} /> Call Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile drawer */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pt-2 pb-5 border-t border-gray-100 bg-white space-y-1">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                className="block px-4 py-3 text-gray-700 font-medium rounded-xl hover:bg-green-50 hover:text-green-800 transition-colors">
                {l.label}
              </a>
            ))}
            <a href={`tel:${phone}`}
              className="flex items-center justify-center gap-2 mt-2 bg-[#15803d] text-white px-5 py-3 rounded-full text-sm font-semibold">
              <Phone size={14} /> Call: {phone}
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
