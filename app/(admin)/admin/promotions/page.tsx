'use client'

import { useState, useEffect } from 'react'
import { FiPlus, FiTrash2, FiX } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import type { Promotion } from '@/types'

const card  = { background: '#1a1a1a', border: '1px solid #2a2a2a' }
const modal = { background: '#111111', border: '1px solid #2a2a2a' }
const thead = { background: '#111111', borderBottom: '1px solid #2a2a2a' }
const lbl   = 'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5'

export default function AdminPromotionsPage() {
  const [promos, setPromos] = useState<Promotion[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const [code, setCode]     = useState('')
  const [name, setName]     = useState('')
  const [type, setType]     = useState<'percentage'|'fixed'|'free_shipping'>('percentage')
  const [value, setValue]   = useState('')
  const [minOrder, setMinOrder] = useState('')
  const [maxUses, setMaxUses]   = useState('')
  const [expires, setExpires]   = useState('')

  const fetchPromos = async () => {
    setLoading(true)
    const { data } = await createClient().from('promotions').select('*').order('created_at', { ascending: false })
    setPromos(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchPromos() }, [])

  const resetForm = () => { setCode(''); setName(''); setType('percentage'); setValue(''); setMinOrder(''); setMaxUses(''); setExpires('') }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !value) return toast.error('Name and value required')
    setSaving(true)
    const payload = {
      code: code || null, name, type, value: Number(value),
      min_order_amount: Number(minOrder) || 0,
      max_uses: maxUses ? Number(maxUses) : null,
      expires_at: expires || null,
      is_active: true, used_count: 0,
    }
    const { error } = await createClient().from('promotions').insert(payload)
    if (error) { toast.error(error.message); setSaving(false); return }
    toast.success('Promotion created!')
    setOpen(false)
    resetForm()
    fetchPromos()
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this promotion?')) return
    await createClient().from('promotions').delete().eq('id', id)
    toast.success('Deleted')
    fetchPromos()
  }

  const handleToggle = async (promo: Promotion) => {
    await createClient().from('promotions').update({ is_active: !promo.is_active }).eq('id', promo.id)
    fetchPromos()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Promotions</h1>
          <p className="text-gray-luxury text-sm">{promos.length} promotions</p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-4 h-4" /> New Promotion
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden" style={card}>
        <table className="w-full text-sm">
          <thead style={thead}>
            <tr>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Name / Code</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Discount</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Uses</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Expires</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Status</th>
              <th className="text-right px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(3)].map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                  <td colSpan={6} className="px-5 py-4">
                    <div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} />
                  </td>
                </tr>
              ))
            ) : promos.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-12 text-gray-luxury">No promotions yet</td></tr>
            ) : promos.map((promo, idx) => (
              <tr key={promo.id}
                style={{ borderBottom: idx < promos.length - 1 ? '1px solid #2a2a2a' : 'none' }}
                className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{promo.name}</p>
                  {promo.code && <p className="text-xs font-mono text-green">{promo.code}</p>}
                </td>
                <td className="px-5 py-4 text-white">
                  {promo.type === 'percentage' ? `${promo.value}%` :
                   promo.type === 'fixed' ? `KSh ${promo.value}` : 'Free Shipping'}
                </td>
                <td className="px-5 py-4 text-gray-luxury">
                  {promo.used_count}{promo.max_uses ? ` / ${promo.max_uses}` : ''}
                </td>
                <td className="px-5 py-4 text-gray-luxury text-xs">
                  {promo.expires_at ? new Date(promo.expires_at).toLocaleDateString('en-KE') : 'Never'}
                </td>
                <td className="px-5 py-4">
                  <button onClick={() => handleToggle(promo)}
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                      promo.is_active ? 'bg-green/10 text-green border-green/30' : 'bg-white/5 text-gray-luxury border-white/10'
                    }`}>
                    {promo.is_active ? 'Active' : 'Inactive'}
                  </button>
                </td>
                <td className="px-5 py-4 text-right">
                  <button onClick={() => handleDelete(promo.id)}
                    className="p-2 text-gray-luxury hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="rounded-2xl w-full max-w-md shadow-2xl" style={modal}>
            <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #2a2a2a' }}>
              <h2 className="font-semibold text-white">New Promotion</h2>
              <button onClick={() => { setOpen(false); resetForm() }}
                className="p-2 text-gray-luxury hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Name *</label>
                  <input value={name} onChange={e => setName(e.target.value)} required className="input w-full" placeholder="Summer Sale" />
                </div>
                <div>
                  <label className={lbl}>Code (optional)</label>
                  <input value={code} onChange={e => setCode(e.target.value.toUpperCase())} className="input w-full font-mono" placeholder="SAVE20" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Type</label>
                  <select value={type} onChange={e => setType(e.target.value as any)} className="input w-full">
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Amount</option>
                    <option value="free_shipping">Free Shipping</option>
                  </select>
                </div>
                <div>
                  <label className={lbl}>Value *</label>
                  <input type="number" value={value} onChange={e => setValue(e.target.value)} required min="0" className="input w-full"
                    placeholder={type === 'percentage' ? '20' : '500'} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={lbl}>Min Order (KSh)</label>
                  <input type="number" value={minOrder} onChange={e => setMinOrder(e.target.value)} min="0" className="input w-full" placeholder="0" />
                </div>
                <div>
                  <label className={lbl}>Max Uses</label>
                  <input type="number" value={maxUses} onChange={e => setMaxUses(e.target.value)} min="1" className="input w-full" placeholder="Unlimited" />
                </div>
              </div>
              <div>
                <label className={lbl}>Expires At</label>
                <input type="date" value={expires} onChange={e => setExpires(e.target.value)} className="input w-full" />
              </div>
              <div className="flex gap-3 pt-2" style={{ borderTop: '1px solid #2a2a2a' }}>
                <button type="button" onClick={() => { setOpen(false); resetForm() }} className="flex-1 btn-outline py-2.5 mt-4">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary py-2.5 mt-4 disabled:opacity-60">
                  {saving ? 'Creating...' : 'Create Promotion'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
