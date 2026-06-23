'use client'
import { useEffect, useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Save, Upload } from 'lucide-react'

export default function SettingsPage() {
  const [s, setS] = useState<any>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => { supabase.from('site_settings').select('*').single().then(({ data }) => { if (data) setS(data); setLoading(false) }) }, [])

  const uploadLogo = async (file: File) => {
    setUploading(true)
    const name = `logo/logo.${file.name.split('.').pop()}`
    const { error } = await supabase.storage.from('farmfield').upload(name, file, { upsert: true })
    if (error) { toast.error('Upload failed'); setUploading(false); return }
    const { data } = supabase.storage.from('farmfield').getPublicUrl(name)
    setS((prev: any) => ({ ...prev, logo_url: data.publicUrl })); toast.success('Logo uploaded!'); setUploading(false)
  }

  const save = async () => {
    setSaving(true)
    const { error } = await supabase.from('site_settings').upsert({ ...s, id: s.id || 1, updated_at: new Date().toISOString() })
    if (error) toast.error(error.message)
    else toast.success('Settings saved! Website updated live 🚀')
    setSaving(false)
  }

  const F = ({ label, k, placeholder, type = 'text', span = false }: { label: string; k: string; placeholder: string; type?: string; span?: boolean }) => (
    <div className={span ? 'md:col-span-2' : ''}>
      <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5 block">{label}</label>
      <input type={type} value={s[k] || ''} onChange={e => setS((prev: any) => ({ ...prev, [k]: e.target.value }))} placeholder={placeholder}
        className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm transition-colors" />
    </div>
  )

  if (loading) return <div className="flex justify-center py-20"><div className="spinner"></div></div>

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div><h2 className="text-xl font-black text-gray-900">Site Settings</h2><p className="text-gray-400 text-sm mt-0.5">Changes go live instantly on the website</p></div>
        <button onClick={save} disabled={saving} className="bg-[#15803d] text-white px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#14532d] disabled:opacity-60 shadow-sm">
          <Save size={16} />{saving ? 'Saving...' : 'Save All'}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Company */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-5 text-sm uppercase tracking-wide text-green-800">🏢 Company Info</h3>
          <div className="space-y-4">
            <F label="Company Name" k="company_name" placeholder="Farm Field" />
            <F label="Tagline" k="tagline" placeholder="Powering Farms. Enriching Lives." />
            <div>
              <label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">About Text</label>
              <textarea value={s.about_text || ''} onChange={e => setS((p: any) => ({ ...p, about_text: e.target.value }))} rows={5}
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm resize-none" placeholder="About your company..." />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-5 text-sm uppercase tracking-wide text-green-800">📞 Contact Info</h3>
          <div className="space-y-4">
            <F label="Phone" k="phone" placeholder="8982970994" type="tel" />
            <F label="WhatsApp" k="whatsapp" placeholder="8982970994" type="tel" />
            <F label="Email" k="email" placeholder="info@farmfield.in" type="email" />
            <F label="Website" k="website" placeholder="farmfield.in" />
            <div>
              <label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Address</label>
              <textarea value={s.address || ''} onChange={e => setS((p: any) => ({ ...p, address: e.target.value }))} rows={2}
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm resize-none" />
            </div>
          </div>
        </div>

        {/* Map embed — admin can change the map URL */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-2 text-sm uppercase tracking-wide text-green-800">🗺️ Google Map</h3>
          <p className="text-xs text-gray-400 mb-4">Paste Google Maps embed URL. Go to maps.google.com → Share → Embed → copy the src URL.</p>
          <div>
            <label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Map Embed URL</label>
            <input value={s.map_embed_url || ''} onChange={e => setS((p: any) => ({ ...p, map_embed_url: e.target.value }))}
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm"
              placeholder="https://maps.google.com/maps?q=..." />
          </div>
          {s.map_embed_url && (
            <div className="mt-3 rounded-xl overflow-hidden border border-gray-100 h-40">
              <iframe src={s.map_embed_url} width="100%" height="100%" style={{ border: 0 }} loading="lazy" title="Map Preview" />
            </div>
          )}
        </div>

        {/* Social */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-5 text-sm uppercase tracking-wide text-green-800">📱 Social Media</h3>
          <div className="space-y-4">
            <F label="Facebook URL" k="facebook_url" placeholder="https://facebook.com/farmfield" />
            <F label="Instagram URL" k="instagram_url" placeholder="https://instagram.com/farmfield" />
            <F label="YouTube URL" k="youtube_url" placeholder="https://youtube.com/farmfield" />
          </div>
        </div>

        {/* Logo */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 md:col-span-2">
          <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide text-green-800">🖼️ Company Logo</h3>
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {s.logo_url && <img src={s.logo_url} alt="Logo" className="h-20 object-contain border border-gray-100 rounded-xl p-2 bg-gray-50" />}
            <div className="flex-1 w-full space-y-3">
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && uploadLogo(e.target.files[0])} />
              <button onClick={() => fileRef.current?.click()} disabled={uploading}
                className="w-full border-2 border-dashed border-[#15803d] text-[#15803d] py-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-green-50 disabled:opacity-50">
                <Upload size={18} />{uploading ? 'Uploading...' : 'Upload Logo'}
              </button>
              <input value={s.logo_url || ''} onChange={e => setS((p: any) => ({ ...p, logo_url: e.target.value }))}
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm"
                placeholder="Or paste logo URL" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button onClick={save} disabled={saving}
          className="bg-[#15803d] text-white px-10 py-4 rounded-xl font-bold text-base flex items-center gap-2 hover:bg-[#14532d] disabled:opacity-60 shadow-xl">
          <Save size={20} />{saving ? 'Saving...' : 'Save All Changes'}
        </button>
      </div>
    </div>
  )
}
