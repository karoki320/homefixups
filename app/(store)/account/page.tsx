'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FiPackage, FiUser, FiMapPin, FiLogOut, FiChevronRight } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { Profile, Order } from '@/types'

type Tab = 'orders' | 'profile' | 'addresses'

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-100 text-yellow-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped:    'bg-purple-100 text-purple-700',
  delivered:  'bg-green-100 text-green-700',
  cancelled:  'bg-red-100 text-red-700',
}

export default function AccountPage() {
  const router  = useRouter()
  const [tab, setTab]         = useState<Tab>('orders')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [orders, setOrders]   = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving]   = useState(false)
  const [name, setName]       = useState('')
  const [phone, setPhone]     = useState('')
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) { router.push('/login'); return }
      const [{ data: p }, { data: o }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', data.user.id).single(),
        supabase.from('orders').select('*, order_items(count)').eq('user_id', data.user.id).order('created_at', { ascending: false }),
      ])
      setProfile(p)
      setName(p?.name ?? '')
      setPhone(p?.phone ?? '')
      setOrders((o as Order[]) ?? [])
      setLoading(false)
    })
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return
    setSaving(true)
    const { error } = await supabase.from('profiles').update({ name, phone }).eq('id', profile.id)
    if (error) toast.error('Failed to update profile')
    else { toast.success('Profile updated!'); setProfile(prev => prev ? { ...prev, name, phone } : null) }
    setSaving(false)
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/')
    router.refresh()
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4" />
          <div className="h-48 bg-gray-200 rounded-xl" />
        </div>
      </div>
    )
  }

  const TABS = [
    { id: 'orders' as Tab,    label: 'My Orders',  icon: FiPackage },
    { id: 'profile' as Tab,   label: 'Profile',    icon: FiUser },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-navy">My Account</h1>
          <p className="text-gray-500 text-sm mt-1">Welcome back, {profile?.name ?? 'Customer'}</p>
        </div>
        <button onClick={handleSignOut} className="flex items-center gap-2 text-sm text-red-500 hover:underline">
          <FiLogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-8 w-fit">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${tab === t.id ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Orders tab */}
      {tab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="card p-12 text-center">
              <FiPackage className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No orders yet</p>
              <a href="/shop" className="btn-primary">Start Shopping</a>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <p className="font-semibold text-navy">{order.order_number}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{new Date(order.created_at).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`badge ${STATUS_COLORS[order.status] ?? 'bg-gray-100 text-gray-600'}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <span className="font-bold text-navy">{formatPrice(order.total)}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Payment: <span className={order.payment_status === 'paid' ? 'text-green font-semibold' : 'text-orange-500 font-semibold'}>
                      {order.payment_status.charAt(0).toUpperCase() + order.payment_status.slice(1)}
                    </span></span>
                    <FiChevronRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Profile tab */}
      {tab === 'profile' && (
        <div className="card p-6 max-w-md">
          <h2 className="font-semibold text-navy mb-6">Personal Information</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="input w-full" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="input w-full" placeholder="07XX XXX XXX" />
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full py-3 disabled:opacity-60">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
