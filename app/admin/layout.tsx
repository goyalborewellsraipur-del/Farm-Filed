'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { LayoutDashboard, Package, Grid3x3, ImagePlay, Settings2, LogOut, Menu, X, ChevronRight, Eye } from 'lucide-react'

const nav = [
  { href: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
  { href: '/admin/categories', label: 'Categories', icon: <Grid3x3 size={18} /> },
  { href: '/admin/products', label: 'Products', icon: <Package size={18} /> },
  { href: '/admin/hero', label: 'Hero Slides', icon: <ImagePlay size={18} /> },
  { href: '/admin/contact', label: 'Site Settings', icon: <Settings2 size={18} /> },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const path = usePathname()
  const [ok, setOk] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session && path !== '/admin/login') router.push('/admin/login')
      else { setUser(session?.user); setOk(true) }
    })
  }, [])

  if (!ok) return (
    <div className="min-h-screen flex items-center justify-center bg-[#052e16]">
      <div className="text-center"><div className="spinner mx-auto mb-3"></div><p className="text-green-300 text-sm">Loading...</p></div>
    </div>
  )
  if (path === '/admin/login') return <>{children}</>

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className={`admin-sidebar w-60 fixed inset-y-0 left-0 z-50 flex flex-col transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static`}>
        <div className="px-6 py-7 border-b border-green-900/50">
          <p className="text-2xl font-black italic text-white">FARM<span className="text-amber-400">FIELD</span></p>
          <p className="text-green-400 text-xs mt-1">Admin Panel</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {nav.map(item => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${path === item.href ? 'bg-amber-500 text-white' : 'text-green-200 hover:bg-white/10 hover:text-white'}`}>
              {item.icon} {item.label}
              {path === item.href && <ChevronRight size={14} className="ml-auto" />}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-green-900/50">
          {user && <p className="text-green-400 text-xs mb-3 truncate">📧 {user.email}</p>}
          <a href="/" target="_blank" className="flex items-center gap-2 text-green-300 hover:text-white text-xs mb-2 px-2 py-1.5 rounded-lg hover:bg-white/10">
            <Eye size={14} /> View Live Website
          </a>
          <button onClick={async () => { await supabase.auth.signOut(); router.push('/admin/login') }}
            className="flex items-center gap-2 text-red-400 hover:text-white hover:bg-red-600/80 px-4 py-2 rounded-xl w-full text-sm transition-all">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setOpen(false)} />}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-100 px-4 md:px-6 py-4 flex items-center gap-3 sticky top-0 z-30">
          <button onClick={() => setOpen(true)} className="md:hidden text-gray-500"><Menu size={22} /></button>
          <div className="flex-1">
            <h1 className="font-bold text-gray-900 text-base">{nav.find(n => n.href === path)?.label || 'Dashboard'}</h1>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Live
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
