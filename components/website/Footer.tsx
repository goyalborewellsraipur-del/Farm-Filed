import { SiteSettings, Category } from '@/lib/supabase'
import { Phone, Mail, MapPin, Globe } from 'lucide-react'

export default function Footer({ settings, categories }: { settings: SiteSettings | null; categories: Category[] }) {
  const phone = settings?.phone || '8982970994'
  const email = settings?.email || 'info@farmfield.in'
  const address = settings?.address || 'Beside Summet City of Dreams, Kachna, Raipur, C.G.'
  const cats = categories.length ? categories : [
    'Agricultural Tools','Irrigation Equipment','Harvesting Equipment','Crop Protection',
    'Land Preparation','Planting Equipment','Greenhouse & Indoor','Fertilizers & Chemicals','Farmers Safety',
  ].map((n, i) => ({ id: i, name: n, icon: '', description: '', order_index: i, created_at: '' }))

  return (
    <footer style={{ background: '#052e16' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            {settings?.logo_url
              ? <img src={settings.logo_url} alt="Farm Field" className="h-12 mb-4" />
              : <p className="text-3xl font-black italic mb-4"><span className="text-white">FARM</span><span className="text-amber-400">FIELD</span></p>}
            <p className="text-green-300 text-sm leading-relaxed mb-5">{settings?.tagline || 'Powering Farms. Enriching Lives.'}</p>
            <div className="space-y-2">
              <a href={`tel:${phone}`} className="flex items-center gap-2 text-green-300 hover:text-amber-400 transition-colors text-sm"><Phone size={13} />{phone}</a>
              <a href={`mailto:${email}`} className="flex items-center gap-2 text-green-300 hover:text-amber-400 transition-colors text-sm"><Mail size={13} />{email}</a>
              <p className="flex items-start gap-2 text-green-300 text-sm"><MapPin size={13} className="mt-0.5 flex-shrink-0" />{address}</p>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-2">
            <h4 className="text-amber-400 font-bold mb-5 text-sm uppercase tracking-wider">Product Categories</h4>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {cats.slice(0, 16).map((c, i) => (
                <a key={i} href="#products" className="text-green-300 hover:text-amber-400 transition-colors text-sm flex items-center gap-1.5">
                  <span className="text-green-600">›</span>{c.name}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-amber-400 font-bold mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-2 mb-8">
              {['Home','About Us','Products','Why Choose Us','Contact'].map((l, i) => (
                <a key={i} href={`#${l.toLowerCase().replace(/\s+/g,'-')}`}
                  className="block text-green-300 hover:text-amber-400 transition-colors text-sm">
                  <span className="text-green-600">›</span> {l}
                </a>
              ))}
            </div>
            {settings?.facebook_url && <a href={settings.facebook_url} target="_blank" rel="noopener noreferrer" className="text-green-300 hover:text-amber-400 text-sm block mb-1">Facebook</a>}
            {settings?.instagram_url && <a href={settings.instagram_url} target="_blank" rel="noopener noreferrer" className="text-green-300 hover:text-amber-400 text-sm block mb-1">Instagram</a>}
            {settings?.youtube_url && <a href={settings.youtube_url} target="_blank" rel="noopener noreferrer" className="text-green-300 hover:text-amber-400 text-sm block">YouTube</a>}
          </div>
        </div>
      </div>

      <div className="border-t border-green-900/60 py-5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-green-500 text-xs">
          <p>© {new Date().getFullYear()} Farm Field. All rights reserved.</p>
          <p className="flex items-center gap-1"><Globe size={12} />{settings?.website || 'farmfield.in'}</p>
          <p className="text-amber-500 font-semibold">🌿 Powering Farms. Enriching Lives.</p>
        </div>
      </div>
    </footer>
  )
}
