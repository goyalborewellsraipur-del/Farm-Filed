'use client'
import { useEffect, useState, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Save, X, Upload, Search } from 'lucide-react'

type Cat = { id: number; name: string; icon: string }
type Prod = { id: number; name: string; description: string; category_id: number; image_url: string; order_index: number; category?: Cat }
const empty = { name: '', description: '', category_id: 0, image_url: '', order_index: 0 }

export default function ProductsPage() {
  const [prods, setProds] = useState<Prod[]>([])
  const [cats, setCats] = useState<Cat[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [modal, setModal] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [filterCat, setFilterCat] = useState(0)
  const [q, setQ] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const fetchAll = async () => {
    const [{ data: p }, { data: c }] = await Promise.all([
      supabase.from('products').select('*, category:categories(id,name,icon)').order('order_index'),
      supabase.from('categories').select('id,name,icon').order('order_index'),
    ])
    if (p) setProds(p); if (c) setCats(c); setLoading(false)
  }
  useEffect(() => { fetchAll() }, [])

  const upload = async (file: File) => {
    setUploading(true)
    const name = `products/${Date.now()}.${file.name.split('.').pop()}`
    const { error } = await supabase.storage.from('farmfield').upload(name, file, { upsert: true })
    if (error) { toast.error('Upload failed'); setUploading(false); return }
    const { data } = supabase.storage.from('farmfield').getPublicUrl(name)
    setForm(f => ({ ...f, image_url: data.publicUrl })); toast.success('Uploaded!'); setUploading(false)
  }

  const save = async () => {
    if (!form.name.trim()) return toast.error('Name required')
    if (!form.category_id) return toast.error('Select a category')
    const { error } = editId
      ? await supabase.from('products').update(form).eq('id', editId)
      : await supabase.from('products').insert({ ...form, order_index: prods.length + 1 })
    if (error) return toast.error(error.message)
    toast.success(editId ? 'Updated!' : 'Added!'); setForm(empty); setEditId(null); setModal(false); fetchAll()
  }

  const del = async (id: number) => {
    if (!confirm('Delete product?')) return
    await supabase.from('products').delete().eq('id', id); toast.success('Deleted!'); fetchAll()
  }

  const edit = (p: Prod) => {
    setForm({ name: p.name, description: p.description, category_id: p.category_id, image_url: p.image_url, order_index: p.order_index })
    setEditId(p.id); setModal(true)
  }

  const filtered = prods.filter(p =>
    (!filterCat || p.category_id === filterCat) &&
    (!q || p.name.toLowerCase().includes(q.toLowerCase()))
  )

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div><h2 className="text-xl font-black text-gray-900">Products</h2><p className="text-gray-400 text-sm mt-0.5">{prods.length} products total</p></div>
        <button onClick={() => { setForm(empty); setEditId(null); setModal(true) }} className="bg-[#15803d] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#14532d] shadow-sm">
          <Plus size={17} /> Add Product
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1"><Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search products..." className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-green-600 outline-none" /></div>
        <select value={filterCat} onChange={e => setFilterCat(+e.target.value)} className="px-4 py-2.5 border-2 border-gray-100 rounded-xl text-sm focus:border-green-600 outline-none bg-white">
          <option value={0}>All Categories</option>
          {cats.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl my-4">
            <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-bold">{editId ? 'Edit' : 'Add'} Product</h3><button onClick={() => setModal(false)}><X size={22} className="text-gray-400" /></button></div>
            <div className="space-y-4">
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Product Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" placeholder="e.g. Drip Irrigation Kit" /></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Category *</label>
                <select value={form.category_id} onChange={e => setForm({ ...form, category_id: +e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm bg-white">
                  <option value={0}>Select category...</option>
                  {cats.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
                </select></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm resize-none" placeholder="Product description..." /></div>
              <div>
                <label className="text-xs font-semibold text-gray-600 uppercase mb-2 block">Product Image</label>
                {form.image_url && <img src={form.image_url} alt="preview" className="w-full h-36 object-cover rounded-xl mb-3 border border-gray-100" />}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files?.[0] && upload(e.target.files[0])} />
                <button onClick={() => fileRef.current?.click()} disabled={uploading}
                  className="w-full border-2 border-dashed border-[#15803d] text-[#15803d] py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-green-50 disabled:opacity-50 transition-all">
                  <Upload size={16} />{uploading ? 'Uploading...' : 'Upload Image'}
                </button>
                <input value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="w-full mt-2 px-4 py-2.5 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-xs" placeholder="Or paste image URL" />
              </div>
              <div className="flex gap-3 pt-1">
                <button onClick={save} className="flex-1 bg-[#15803d] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#14532d]"><Save size={16} />{editId ? 'Update' : 'Add Product'}</button>
                <button onClick={() => setModal(false)} className="px-5 py-3 border-2 border-gray-100 rounded-xl text-sm font-semibold text-gray-600">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-20"><div className="spinner"></div></div> : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400"><p className="text-5xl mb-3">📦</p><p className="font-medium">{prods.length === 0 ? 'No products yet. Click "Add Product" to start.' : 'No results found.'}</p></div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-green-300 hover:shadow-md transition-all group">
              <div className="relative h-36 bg-gray-50">
                {p.image_url ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" onError={(e: any) => e.target.style.display = 'none'} /> : <div className="w-full h-full flex items-center justify-center text-4xl">{p.category?.icon || '🌾'}</div>}
              </div>
              <div className="p-3">
                <p className="font-semibold text-gray-900 text-xs leading-tight mb-1 line-clamp-2">{p.name}</p>
                <p className="text-[11px] text-[#15803d] font-medium">{p.category?.name}</p>
                <div className="flex gap-1.5 mt-2.5">
                  <button onClick={() => edit(p)} className="flex-1 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 hover:bg-blue-100"><Pencil size={11} /> Edit</button>
                  <button onClick={() => del(p.id)} className="flex-1 py-1.5 bg-red-50 text-red-500 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 hover:bg-red-100"><Trash2 size={11} /> Del</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
