'use client'

import { useState, useEffect, useCallback } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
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

const card  = { background: '#1a1a1a', border: '1px solid #2a2a2a' }
const label = 'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5'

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
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <p className="text-gray-luxury text-sm">{orders.length} orders</p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by order number..." className="input w-full pl-9 text-sm" />
      </div>

      {/* Status filter — horizontally scrollable on mobile */}
      <div className="flex gap-1 p-1 rounded-xl mb-5 overflow-x-auto" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
        {STATUSES.map(s => (
          <button key={s} onClick={() => setStatus(s)}
            className={`px-3 py-2 rounded-lg text-xs font-medium capitalize whitespace-nowrap transition-all flex-shrink-0 ${
              status === s ? 'bg-green/10 text-green border border-green/30' : 'text-gray-luxury hover:text-white'
            }`}>
            {s}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Orders — cards on mobile, table on desktop */}
        <div className="lg:col-span-2">
          {/* Mobile card list */}
          <div className="lg:hidden space-y-3">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="rounded-2xl p-4 animate-pulse" style={card}>
                  <div className="h-4 rounded mb-2" style={{ background: '#2a2a2a' }} />
                  <div className="h-3 rounded w-2/3" style={{ background: '#2a2a2a' }} />
                </div>
              ))
            ) : orders.length === 0 ? (
              <p className="text-center py-10 text-gray-luxury text-sm">No orders found</p>
            ) : orders.map(order => (
              <div key={order.id} onClick={() => setSelected(order)}
                className="rounded-2xl p-4 cursor-pointer transition-all"
                style={{ ...card, background: selected?.id === order.id ? '#1f2d25' : '#1a1a1a' }}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-white text-sm">{order.order_number}</p>
                    <p className="text-xs text-gray-luxury">{order.profiles?.name ?? 'Guest'} · {new Date(order.created_at).toLocaleDateString('en-KE')}</p>
                  </div>
                  <p className="font-bold text-green text-sm">{formatPrice(order.total)}</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className={`badge ${STATUS_COLORS[order.status] ?? 'bg-white/5 text-gray-luxury'}`}>{order.status}</span>
                  <span className={`badge ${PAY_COLORS[order.payment_status] ?? 'bg-white/5 text-gray-luxury'}`}>{order.payment_status}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden lg:block rounded-2xl overflow-hidden" style={card}>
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
                        <span className={`badge ${STATUS_COLORS[order.status] ?? 'bg-white/5 text-gray-luxury'}`}>{order.status}</span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`badge ${PAY_COLORS[order.payment_status] ?? 'bg-white/5 text-gray-luxury'}`}>{order.payment_status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Detail panel — bottom sheet on mobile */}
        {selected && (
          <div className="lg:hidden fixed inset-0 z-50 flex items-end">
            <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
            <div className="relative w-full rounded-t-3xl p-6 overflow-y-auto" style={{ background: '#1a1a1a', maxHeight: '85dvh', paddingBottom: 'env(safe-area-inset-bottom, 24px)' }}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-white">{selected.order_number}</h3>
                  <p className="text-xs text-gray-luxury">{new Date(selected.created_at).toLocaleString('en-KE')}</p>
                </div>
                <button onClick={() => setSelected(null)} className="p-2 text-gray-luxury hover:text-white" style={{ minHeight: '44px', minWidth: '44px' }}>
                  <FiX className="w-5 h-5" />
                </button>
              </div>
              <OrderDetail selected={selected} updateStatus={updateStatus} updatePayment={updatePayment} label={label} />
            </div>
          </div>
        )}

        <div className="hidden lg:block rounded-2xl p-6 h-fit" style={card}>
          {!selected ? (
            <div className="text-center py-10 text-gray-luxury">
              <p className="text-sm">Click an order to view details</p>
            </div>
          ) : (
            <OrderDetail selected={selected} updateStatus={updateStatus} updatePayment={updatePayment} label={label} />
          )}
        </div>
      </div>
    </div>
  )
}

function OrderDetail({ selected, updateStatus, updatePayment, label }: any) {
  return (
    <div>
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
          <label className={label}>Order Status</label>
          <select value={selected.status} onChange={e => updateStatus(selected.id, e.target.value)} className="input w-full text-sm">
            {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label}>Payment Status</label>
          <select value={selected.payment_status} onChange={e => updatePayment(selected.id, e.target.value)} className="input w-full text-sm">
            {['pending','paid','failed','refunded'].map(s => (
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
  )
}
