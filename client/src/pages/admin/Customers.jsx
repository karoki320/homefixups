import { useState } from 'react'
import { FiSearch, FiUser } from 'react-icons/fi'
import { formatPrice } from '../../data/products'

const mockCustomers = [
  { id: '1', name: 'James Mwangi', email: 'james@email.com', phone: '0712345678', order_count: 5, total_spent: 245000, created_at: '2023-06-10' },
  { id: '2', name: 'Sarah Kamau', email: 'sarah@email.com', phone: '0723456789', order_count: 3, total_spent: 89000, created_at: '2023-09-22' },
  { id: '3', name: 'David Ochieng', email: 'david@email.com', phone: '0734567890', order_count: 8, total_spent: 412000, created_at: '2023-03-15' },
  { id: '4', name: 'Grace Wanjiku', email: 'grace@email.com', phone: '0745678901', order_count: 1, total_spent: 78000, created_at: '2024-01-08' },
  { id: '5', name: 'Peter Njoroge', email: 'peter@email.com', phone: '0756789012', order_count: 2, total_spent: 27800, created_at: '2024-02-14' },
]

export default function AdminCustomers() {
  const [search, setSearch] = useState('')
  const filtered = mockCustomers.filter(c =>
    !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Customers</h2>
          <p className="text-gray-400 text-sm">{mockCustomers.length} registered customers</p>
        </div>
      </div>

      <div className="card p-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-9" placeholder="Search customers..." />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Customer', 'Phone', 'Orders', 'Total Spent', 'Joined'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-brand-navy rounded-full flex items-center justify-center text-white text-xs font-semibold">
                        {c.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-brand-navy">{c.name}</p>
                        <p className="text-xs text-gray-400">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{c.phone}</td>
                  <td className="px-4 py-3">
                    <span className="badge bg-brand-navy/10 text-brand-navy">{c.order_count} orders</span>
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold text-brand-navy">{formatPrice(c.total_spent)}</td>
                  <td className="px-4 py-3 text-xs text-gray-400">{c.created_at}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={5} className="text-center py-12 text-gray-400 text-sm">No customers found</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
