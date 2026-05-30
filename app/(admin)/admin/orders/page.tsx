'use client'

import { useState, useEffect, useCallback } from 'react'
import { FiSearch, FiEye } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import toast from 'react-hot-toast'

const STATUSES = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  confirmed:  'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  processing: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  shipped:    'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  delivered:  'bg-green-500/10 text-green-400 border border-green-500/20',
  cancelled:  'bg-red-500/10 text-red-400 border border-red-500/20',
}

const PAY_COLORS: Record<string, string> = {
  pending:  'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  paid:     'bg-green-500/10 text-green-400 border border-green-500/20',
  failed:   'bg-red-500/10 text-red-400 border border-red-500/20',
  refunded: 'bg-gray-500/10 text-gray-400 border border-gray-500/20',
}

const S = {
  card:   { background: '#1a1a1a', border: '1px solid #2a2a2a' },
  div:    { borderColor: '#2a2a2a' },
  label:  'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5',
}

export default function AdminOrdersPage() {
  const [orders, setOrders]     = useState<any[]>([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')
  const [status, setStatus]     = useState('all')
  const [selected, setSelected] = useState<any | null>(null)

  const fetchOrders = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    let q = supabase
      .from('orders')
      .select('*, profiles(name, phone), order_items(count)')
      .order('created_at', { ascending: false })
    if (status !== 'all') q = q.eq('status', status)
    if (search) q = q.ilike('order_number', `%${search}%`)
    const { data } = await q
    setOrders(data ?? [])
    setLoading(false)
  }, [status, search])

  useEffect(() => { fetchOrders() }, [fetchOrders])

  const updateStatus = async (orderId: string, newStatus: string) => {
    const { error } = await createClient().from('orders').update({ status: newStatus }).eq('id', orderId)
    if (error) { toast.error('Failed to update'); return }
    toast.success('Status updated')
    fetchOrders()
    if (selected?.id === orderId) setSelected((prev: any) => ({ ...prev, status: newStatus }))
  }

  const updatePayment = async (orderId: string, paymentStatus: string) => {
    const { error } = await createClient().from('orders').update({ payment_status: paymentStatus }).eq('id', orderId)
    if (error) { toast.error('Failed to update'); return }
    toast.success('Payment status updated')
    fetchOrders()
    if (selected?.id === orderId) setSelected((prev: any) => ({ ...prev, payment_status: paymentStatus }))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <p className="text-gray-luxury text-sm">{orders.length} orders</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-48">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by order number..." className="input w-full pl-9 text-sm" />
        </div>
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
          {STATUSES.map(s => (
            <button key={s} onClick={() => setStatus(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                status === s ? 'bg-green/10 text-green border border-green/30' : 'text-gray-luxury hover:text-white'
              }`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Orders list */}
        <div className="lg:col-span-2 rounded-2xl overflow-hidden" style={S.card}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead style={{ background: '#111', borderBottom: '1px solid #2a2a2a' }}>
                <tr>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Order</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Customer</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Total</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Payment</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  [...Array(6)].map((_, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                      {[...Array(5)].map((_, j) => (
                        <td key={j} className="px-5 py-4"><div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} /></td>
                      ))}
                    </tr>
                  ))
                ) : orders.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-12 text-gray-luxury">No orders found</td></tr>
                ) : orders.map((order, idx) => (
                  <tr key={order.id}
                    style={{ borderBottom: idx < orders.length - 1 ? '1px solid #2a2a2a' : 'none', background: selected?.id === order.id ? 'rgba(0,200,150,0.05)' : undefined }}
                    className="cursor-pointer hover:bg-white/2 transition-colors"
                    onClick={() => setSelected(order)}>
                    <td className="px-5 py-4">
                      <p className="font-medium text-white">{order.order_number}</p>
                      <p className="text-xs text-gray-luxury">{new Date(order.created_at).toLocaleDateString('en-KE')}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-white/80">{order.profiles?.name ?? 'Guest'}</p>
                      {order.profiles?.phone && <p className="text-xs text-gray-luxury">{order.profiles.phone}</p>}
                    </td>
                    <td className="px-5 py-4 font-semibold text-white">{formatPrice(order.total)}</td>
                    <td className="px-5 py-4">
                      <span className={`badge ${STATUS_COLORS[order.status] ?? 'bg-white/5 text-gray-luxury'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${PAY_COLORS[order.payment_status] ?? 'bg-white/5 text-gray-luxury'}`}>
                        {order.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        <div className="rounded-2xl p-6 h-fit" style={S.card}>
          {!selected ? (
            <div className="text-center py-10 text-gray-luxury">
              <FiEye className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="text-sm">Click an order to view details</p>
            </div>
          ) : (
            <div>
              <h3 className="font-semibold text-white mb-0.5">{selected.order_number}</h3>
              <p className="text-xs text-gray-luxury mb-5">{new Date(selected.created_at).toLocaleString('en-KE')}</p>

              <div className="space-y-4 mb-5">
                <div>
                  <p className="text-xs text-gray-luxury uppercase tracking-wider mb-1">Customer</p>
                  <p className="text-sm font-medium text-white">{selected.profiles?.name ?? 'Guest'}</p>
                  {selected.profiles?.phone && <p className="text-xs text-gray-luxury">{selected.profiles.phone}</p>}
                </div>
                {selected.shipping_address && (
                  <div>
                    <p className="text-xs text-gray-luxury uppercase tracking-wider mb-1">Delivery Address</p>
                    <p className="text-sm text-white/80">{selected.shipping_address.address_line1}, {selected.shipping_address.area}, {selected.shipping_address.city}</p>
                  </div>
                )}
                {selected.mpesa_ref && (
                  <div>
                    <p className="text-xs text-gray-luxury uppercase tracking-wider mb-1">M-Pesa Ref</p>
                    <p className="text-sm font-mono text-green">{selected.mpesa_ref}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-3 pt-2" style={{ borderTop: '1px solid #2a2a2a' }}>
                  <div>
                    <p className="text-xs text-gray-luxury mb-1">Subtotal</p>
                    <p className="text-sm font-medium text-white">{formatPrice(selected.subtotal)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-luxury mb-1">Shipping</p>
                    <p className="text-sm font-medium text-white">{selected.shipping_fee === 0 ? 'Free' : formatPrice(selected.shipping_fee)}</p>
                  </div>
                  <div className="col-span-2 pt-2" style={{ borderTop: '1px solid #2a2a2a' }}>
                    <p className="text-xs text-gray-luxury mb-1">Total</p>
                    <p className="text-lg font-bold text-green">{formatPrice(selected.total)}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className={S.label}>Order Status</label>
                  <select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)} className="input w-full text-sm">
                    {STATUSES.filter(s => s !== 'all').map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={S.label}>Payment Status</label>
                  <select value={selected.payment_status} onChange={e => updatePayment(selected.id, e.target.value)} className="input w-full text-sm">
                    {['pending', 'paid', 'failed', 'refunded'].map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              {selected.notes && (
                <div className="mt-4 pt-4" style={{ borderTop: '1px solid #2a2a2a' }}>
                  <p className="text-xs text-gray-luxury uppercase tracking-wider mb-1">Notes</p>
                  <p className="text-sm text-white/70">{selected.notes}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
