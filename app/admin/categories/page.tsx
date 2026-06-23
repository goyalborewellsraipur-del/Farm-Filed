'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react'

type Cat = { id: number; name: string; icon: string; description: string; order_index: number }
const empty = { name: '', icon: '🌾', description: '', order_index: 0 }
const icons = ['🔧','🌱','🌿','🌾','📦','💧','⚙️','🚜','🌻','🏗️','🛡️','📡','🏡','🧪','⛑️','🌽','💦','🔬','🌳','🎯','🪚','🌊','🍃','🌈']

export default function CatsPage() {
  const [list, setList] = useState<Cat[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState<number | null>(null)
  const [modal, setModal] = useState(false)

  const fetch = async () => {
    const { data } = await supabase.from('categories').select('*').order('order_index')
    if (data) setList(data); setLoading(false)
  }
  useEffect(() => { fetch() }, [])

  const save = async () => {
    if (!form.name.trim()) return toast.error('Name required')
    const { error } = editId
      ? await supabase.from('categories').update(form).eq('id', editId)
      : await supabase.from('categories').insert({ ...form, order_index: list.length + 1 })
    if (error) return toast.error(error.message)
    toast.success(editId ? 'Updated!' : 'Added!'); setForm(empty); setEditId(null); setModal(false); fetch()
  }

  const del = async (id: number) => {
    if (!confirm('Delete category? All its products will be deleted too.')) return
    await supabase.from('categories').delete().eq('id', id); toast.success('Deleted!'); fetch()
  }

  const edit = (c: Cat) => { setForm({ name: c.name, icon: c.icon, description: c.description, order_index: c.order_index }); setEditId(c.id); setModal(true) }

  return (
    <div>
      <div className="flex items-center justify-between mb-7">
        <div><h2 className="text-xl font-black text-gray-900">Categories</h2><p className="text-gray-400 text-sm mt-0.5">{list.length} categories on website</p></div>
        <button onClick={() => { setForm(empty); setEditId(null); setModal(true) }} className="bg-[#15803d] text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-[#14532d] transition-all shadow-sm">
          <Plus size={17} /> Add Category
        </button>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-bold">{editId ? 'Edit' : 'Add'} Category</h3><button onClick={() => setModal(false)}><X size={22} className="text-gray-400" /></button></div>
            <div className="space-y-4">
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Name *</label>
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" placeholder="e.g. Irrigation Products" /></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-2 block">Icon</label>
                <div className="flex flex-wrap gap-1.5 mb-2">{icons.map(ic => <button key={ic} onClick={() => setForm({ ...form, icon: ic })} className={`text-xl p-1.5 rounded-lg border-2 transition-all ${form.icon === ic ? 'border-green-600 bg-green-50' : 'border-transparent hover:border-gray-200'}`}>{ic}</button>)}</div>
                <input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} className="w-full px-3 py-2 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" placeholder="Or type emoji" /></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Description</label>
                <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" placeholder="Short description" /></div>
              <div><label className="text-xs font-semibold text-gray-600 uppercase mb-1.5 block">Display Order</label>
                <input type="number" value={form.order_index} onChange={e => setForm({ ...form, order_index: +e.target.value })} className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm" /></div>
              <div className="flex gap-3 pt-1">
                <button onClick={save} className="flex-1 bg-[#15803d] text-white py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#14532d]"><Save size={16} />{editId ? 'Update' : 'Add'}</button>
                <button onClick={() => setModal(false)} className="px-5 py-3 border-2 border-gray-100 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {loading ? <div className="flex justify-center py-20"><div className="spinner"></div></div> : (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              <tr><th className="text-left px-5 py-3.5">#</th><th className="text-left px-5 py-3.5">Icon</th><th className="text-left px-5 py-3.5">Name</th><th className="text-left px-5 py-3.5 hidden md:table-cell">Description</th><th className="text-right px-5 py-3.5">Actions</th></tr>
            </thead>
            <tbody>{list.map((c, i) => (
              <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/60 transition-colors">
                <td className="px-5 py-3.5 text-gray-400 text-sm">{c.order_index}</td>
                <td className="px-5 py-3.5 text-2xl">{c.icon}</td>
                <td className="px-5 py-3.5 font-semibold text-gray-900 text-sm">{c.name}</td>
                <td className="px-5 py-3.5 text-gray-400 text-sm hidden md:table-cell">{c.description}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => edit(c)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all"><Pencil size={15} /></button>
                    <button onClick={() => del(c.id)} className="p-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-all"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
          {list.length === 0 && <div className="text-center py-16 text-gray-400"><p className="text-4xl mb-3">📂</p><p className="font-medium">No categories yet</p></div>}
        </div>
      )}
    </div>
  )
}
