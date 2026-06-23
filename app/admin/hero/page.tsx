'use client'
import { useEffect, useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Save, X, Upload, ToggleLeft, ToggleRight } from 'lucide-react'

type Slide = { id: number; title: string; subtitle: string; image_url: string; cta_text: string; cta_link: string; order_index: number; is_active: boolean }
const empty = { title: '', subtitle: '', image_url: '', cta_text: 'Explore Products', cta_link: '#products', order_index: 1, is_active: true }

export default function HeroPage() {
  const [list, setList] = useState<Slide[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [modal, setModal] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const fetch = async () => { const { data } = await supabase.from('hero_slides').select('*').order('order_index'); if (data) setList(data); setLoading(false) }
  useEffect(() => { fetch() }, [])

  const upload = async (file: File) => {
    setUploading(true)
    const name = `hero/${Date.now()}.${file.name.split('.').pop()}`
    const { error } = await supabase.storage.from('farmfield').upload(name, file, { upsert: true })
    if (error) { toast.error('Upload failed'); setUploading(false); return }
    const { data } = supabase.storage.from('farmfield').getPublicUrl(name)
    setForm(f => ({ ...f, image_url: data.publicUrl })); toast.success('Uploaded!'); setUploading(false)
  }

  const save = async () => {
    if (!form.title.trim()) return toast.error('Title required')
    const { error } = editId
      ? await supabase.from('hero_slides').update(form).eq('id', editId)
      : await supabase.from('hero_slides').insert(form)
    if (error) return toast.error(error.message)
    toast.success(editId ? 'Updated!' : 'Added!'); setForm(empty); setEditId(null); setModal(false); fetch()
  }

  const del = async (id: number) => { if (!confirm('Delete slide?')) return; await supabase.from('hero_slides').delete().eq('id', id); toast.success('Deleted!'); fetch() }
  const toggle = async (id: number, cur: boolean) => { await supabase.from('hero_slides').update({ is_active: !cur }).eq('id', id); toast.success(cur ? 'Hidden' : 'Activated!'); fetch() }
  const edit = (s: Slide) => { setForm({ title: s.title, subtitle: s.subtitle, image_url: s.image_url, cta_text: s.cta_text, cta_link: s.cta_link, order_index: s.order_index, is_active: s.is_active }); setEditId(s.id); setModal(true) }

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div><h2 className="text-xl font-black text-gray-900">Hero Slides</h2><p className="text-gray-400 text-sm mt-0.5">Manage homepage banner</p></div>
        <button onClick={() => { setForm(empty); setEditId(null); setModal(true) }} className="bg-[#15803d] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#14532d] shadow-sm">
          <Plus size={17} /> Add Slide
        </button>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl my-4">
            <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-bold">{editId ? 'Edit' : 'Add'} Slide</h3><button onClick={() => setModal(false)}><X size={22} className="text-gray-400" /></button></div>
            <div className="space-y-4">
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Title *</label><input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" placeholder="Main heading" /></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Subtitle</label><textarea value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} rows={2} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm resize-none" /></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Button Text</label><input value={form.cta_text} onChange={e => setForm({ ...form, cta_text: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" /></div>
                <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Button Link</label><input value={form.cta_link} onChange={e => setForm({ ...form, cta_link: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" /></div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase mb-2 block">Background Image</label>
                {form.image_url && <img src={form.image_url} alt="" className="w-full h-28 object-cover rounded-xl mb-2 border border-gray-100" />}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && upload(e.target.files[0])} />
                <button onClick={() => fileRef.current?.click()} disabled={uploading} className="w-full border-2 border-dashed border-[#15803d] text-[#15803d] py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-green-50 disabled:opacity-50">
                  <Upload size={16} />{uploading ? 'Uploading...' : 'Upload Image'}
                </button>
                <input value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="w-full mt-2 px-4 py-2.5 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-xs" placeholder="Or paste image URL" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-gray-700">Show on website</span>
                <button onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`text-2xl ${form.is_active ? 'text-green-600' : 'text-gray-300'}`}>{form.is_active ? <ToggleRight size={30} /> : <ToggleLeft size={30} />}</button>
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={save} className="flex-1 bg-[#15803d] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#14532d]"><Save size={16} />{editId ? 'Update' : 'Add Slide'}</button>
                <button onClick={() => setModal(false)} className="px-5 py-3 border-2 border-gray-100 rounded-xl text-sm font-semibold text-gray-600">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-20"><div className="spinner"></div></div> : (
        <div className="space-y-3">
          {list.map(s => (
            <div key={s.id} className={`bg-white rounded-2xl border-2 overflow-hidden flex ${s.is_active ? 'border-green-100' : 'border-gray-100 opacity-60'}`}>
              <div className="w-36 h-24 flex-shrink-0 bg-gray-50"><img src={s.image_url || 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'} alt="" className="w-full h-full object-cover" onError={(e: any) => e.target.src = 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'} /></div>
              <div className="flex-1 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-gray-900 text-sm truncate">{s.title}</p>
                  <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">{s.subtitle}</p>
                  <span className={`inline-block text-xs px-2 py-0.5 rounded-full font-semibold mt-1.5 ${s.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{s.is_active ? '✅ Active' : '⏸ Hidden'}</span>
                </div>
                <div className="flex gap-1.5 flex-shrink-0">
                  <button onClick={() => toggle(s.id, s.is_active)} className={`p-2 rounded-lg transition-all ${s.is_active ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'}`}>{s.is_active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}</button>
                  <button onClick={() => edit(s)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"><Pencil size={16} /></button>
                  <button onClick={() => del(s.id)} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"><Trash2 size={16} /></button>
                </div>
              </div>
            </div>
          ))}
          {list.length === 0 && <div className="text-center py-16 text-gray-400"><p className="text-5xl mb-3">🖼️</p><p className="font-medium">No slides yet</p></div>}
        </div>
      )}
    </div>
  )
}
