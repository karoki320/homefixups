import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiEye } from 'react-icons/fi'
import { formatPrice } from '../../data/products'

const mockOrders = [
  { id: 'uuid-1', order_number: 'HFU-001234', customer_name: 'James Mwangi', customer_email: 'james@email.com', total: 45000, status: 'delivered', payment_status: 'paid', created_at: '2024-03-15T14:00:00', item_count: 2 },
  { id: 'uuid-2', order_number: 'HFU-001235', customer_name: 'Sarah Kamau', customer_email: 'sarah@email.com', total: 28500, status: 'processing', payment_status: 'paid', created_at: '2024-03-15T11:30:00', item_count: 1 },
  { id: 'uuid-3', order_number: 'HFU-001236', customer_name: 'David Ochieng', customer_email: 'david@email.com', total: 18500, status: 'pending', payment_status: 'unpaid', created_at: '2024-03-14T09:00:00', item_count: 1 },
  { id: 'uuid-4', order_number: 'HFU-001237', customer_name: 'Grace Wanjiku', customer_email: 'grace@email.com', total: 78000, status: 'confirmed', payment_status: 'paid', created_at: '2024-03-14T08:00:00', item_count: 3 },
  { id: 'uuid-5', order_number: 'HFU-001238', customer_name: 'Peter Njoroge', customer_email: 'peter@email.com', total: 9800, status: 'shipped', payment_status: 'paid', created_at: '2024-03-13T16:00:00', item_count: 1 },
  { id: 'uuid-6', order_number: 'HFU-001239', customer_name: 'Alice Muthoni', customer_email: 'alice@email.com', total: 52000, status: 'cancelled', payment_status: 'refunded', created_at: '2024-03-12T12:00:00', item_count: 2 },
]

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const payColors = {
  paid: 'bg-green-100 text-green-700',
  unpaid: 'bg-yellow-100 text-yellow-700',
  refunded: 'bg-gray-100 text-gray-600',
  failed: 'bg-red-100 text-red-700',
}

export default function AdminOrders() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('')

  const filtered = mockOrders.filter(o => {
    const matchSearch = !search || o.order_number.includes(search) || o.customer_name.toLowerCase().includes(search.toLowerCase())
    const matchStatus = !statusFilter || o.status === statusFilter
    return matchSearch && matchStatus
  })

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Orders</h2>
          <p className="text-gray-400 text-sm">{mockOrders.length} total orders</p>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: mockOrders.length, color: 'bg-brand-navy/10 text-brand-navy' },
          { label: 'Pending', value: mockOrders.filter(o => o.status === 'pending').length, color: 'bg-yellow-50 text-yellow-600' },
          { label: 'Processing', value: mockOrders.filter(o => ['confirmed','processing','shipped'].includes(o.status)).length, color: 'bg-blue-50 text-blue-600' },
          { label: 'Delivered', value: mockOrders.filter(o => o.status === 'delivered').length, color: 'bg-green-50 text-green-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`card p-4 ${color}`}>
            <p className="text-2xl font-bold">{value}</p>
            <p className="text-sm mt-0.5 opacity-70">{label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="card p-4 flex gap-3">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" placeholder="Search order or customer..." />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-44">
          <option value="">All Statuses</option>
          {['pending','confirmed','processing','shipped','delivered','cancelled'].map(s => (
            <option key={s} value={s} className="capitalize">{s}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Order #', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-semibold text-brand-navy">{order.order_number}</td>
                  <td className="px-4 py-3">
                    <p className="text-sm text-brand-navy">{order.customer_name}</p>
                    <p className="text-xs text-gray-400">{order.customer_email}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{order.item_count}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-brand-navy">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3"><span className={`badge ${payColors[order.payment_status]}`}>{order.payment_status}</span></td>
                  <td className="px-4 py-3"><span className={`badge ${statusColors[order.status]}`}>{order.status}</span></td>
                  <td className="px-4 py-3 text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <Link to={`/admin/orders/${order.id}`} className="p-1.5 text-gray-400 hover:text-brand-navy transition-colors inline-flex">
                      <FiEye className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={8} className="text-center py-12 text-gray-400 text-sm">No orders found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
