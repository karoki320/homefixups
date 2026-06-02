'use client'

import { useState, useEffect } from 'react'
import { FiSearch, FiUser } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<any[]>([])
  const [loading, setLoading]    = useState(true)
  const [search, setSearch]      = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      let q = createClient()
        .from('profiles')
        .select('*, orders(count)')
        .eq('role', 'customer')
        .order('created_at', { ascending: false })
      if (search) q = q.ilike('name', `%${search}%`)
      const { data } = await q
      setCustomers(data ?? [])
      setLoading(false)
    }
    load()
  }, [search])

  return (
    <div>
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-white">Customers</h1>
        <p className="text-gray-luxury text-sm">{customers.length} registered customers</p>
      </div>

      <div className="relative mb-5">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search customers..." className="input w-full pl-9 text-sm" />
      </div>

      {/* Mobile: card list */}
      <div className="lg:hidden space-y-3">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl p-4 animate-pulse" style={card}>
              <div className="h-4 rounded mb-2" style={{ background: '#2a2a2a' }} />
              <div className="h-3 rounded w-2/3" style={{ background: '#2a2a2a' }} />
            </div>
          ))
        ) : customers.length === 0 ? (
          <p className="text-center py-10 text-gray-luxury text-sm">No customers found</p>
        ) : customers.map(c => (
          <div key={c.id} className="rounded-2xl p-4" style={card}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-green font-bold flex-shrink-0"
                style={{ background: 'rgba(0,200,150,0.1)', border: '1px solid rgba(0,200,150,0.2)' }}>
                {c.name?.[0]?.toUpperCase() ?? <FiUser className="w-4 h-4" />}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{c.name ?? 'Unknown'}</p>
                <p className="text-xs text-gray-luxury">{c.email ?? '—'}</p>
              </div>
              <span className="ml-auto text-xs text-gray-luxury">{c.orders?.[0]?.count ?? 0} orders</span>
            </div>
            <div className="flex gap-4 text-xs text-gray-luxury">
              <span>{c.phone ?? 'No phone'}</span>
              <span className="ml-auto">{new Date(c.created_at).toLocaleDateString('en-KE')}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden lg:block rounded-2xl overflow-hidden" style={card}>
        <table className="w-full text-sm">
          <thead style={{ background: '#111', borderBottom: '1px solid #2a2a2a' }}>
            <tr>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Customer</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Email</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Phone</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Orders</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Joined</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                  {[...Array(5)].map((_, j) => (
                    <td key={j} className="px-5 py-4"><div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} /></td>
                  ))}
                </tr>
              ))
            ) : customers.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-luxury">No customers found</td></tr>
            ) : customers.map((c, idx) => (
              <tr key={c.id} style={{ borderBottom: idx < customers.length - 1 ? '1px solid #2a2a2a' : 'none' }}
                className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-green font-bold text-sm flex-shrink-0"
                      style={{ background: 'rgba(0,200,150,0.1)', border: '1px solid rgba(0,200,150,0.2)' }}>
                      {c.name?.[0]?.toUpperCase() ?? <FiUser className="w-4 h-4" />}
                    </div>
                    <p className="font-medium text-white">{c.name ?? 'Unknown'}</p>
                  </div>
                </td>
                <td className="px-5 py-4 text-gray-luxury text-xs">{c.email ?? '—'}</td>
                <td className="px-5 py-4 text-gray-luxury">{c.phone ?? '—'}</td>
                <td className="px-5 py-4"><span className="font-semibold text-white">{c.orders?.[0]?.count ?? 0}</span></td>
                <td className="px-5 py-4 text-gray-luxury text-xs">{new Date(c.created_at).toLocaleDateString('en-KE')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
