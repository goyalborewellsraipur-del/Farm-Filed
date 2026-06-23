'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import toast from 'react-hot-toast'
import { Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass })
    if (error) toast.error(error.message)
    else { toast.success('Welcome back!'); router.push('/admin') }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #052e16 0%, #14532d 60%, #15803d 100%)' }}>
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <p className="text-4xl font-black italic mb-1"><span style={{ color: '#14532d' }}>FARM</span><span style={{ color: '#d97706' }}>FIELD</span></p>
          <p className="text-gray-400 text-sm">Admin Panel — Authorized Access Only</p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block uppercase tracking-wide">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="admin@farmfield.in"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm transition-colors" />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block uppercase tracking-wide">Password</label>
            <div className="relative">
              <input type={show ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} required placeholder="••••••••"
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-xl focus:border-green-600 outline-none text-sm transition-colors pr-11" />
              <button type="button" onClick={() => setShow(!show)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3.5 rounded-xl font-bold text-white text-sm transition-all disabled:opacity-60 mt-2"
            style={{ background: 'linear-gradient(135deg, #14532d, #15803d)' }}>
            {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>
        </form>
      </div>
    </div>
  )
}
