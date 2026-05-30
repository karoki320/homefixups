import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { FiUser, FiShoppingBag, FiHeart, FiMapPin, FiLogOut } from 'react-icons/fi'
import { formatPrice } from '../data/products'

const mockOrders = [
  { id: 'HFU-001234', date: '2024-03-15', status: 'Delivered', total: 45000, items: 2 },
  { id: 'HFU-001198', date: '2024-02-20', status: 'Processing', total: 18500, items: 1 },
]

const statusColor = { Delivered: 'bg-green-100 text-green-700', Processing: 'bg-blue-100 text-blue-700', Cancelled: 'bg-red-100 text-red-700' }

export default function Account() {
  const { user, logout } = useAuth()
  const [tab, setTab] = useState('orders')

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="card p-5 text-center mb-4">
              <div className="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <h3 className="font-semibold text-brand-navy">{user?.name}</h3>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>
            <div className="card overflow-hidden">
              {[
                { id: 'orders', label: 'My Orders', icon: FiShoppingBag },
                { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
                { id: 'addresses', label: 'Addresses', icon: FiMapPin },
                { id: 'profile', label: 'Profile', icon: FiUser },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors border-b border-gray-100 last:border-0 ${tab === id ? 'bg-brand-green/10 text-brand-green' : 'text-gray-700 hover:bg-gray-50'}`}
                >
                  <Icon className="w-4 h-4" /> {label}
                </button>
              ))}
              <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                <FiLogOut className="w-4 h-4" /> Sign Out
              </button>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            {tab === 'orders' && (
              <div className="card">
                <div className="p-5 border-b border-gray-100">
                  <h2 className="font-semibold text-brand-navy">My Orders</h2>
                </div>
                {mockOrders.length === 0 ? (
                  <div className="text-center py-12 text-gray-400">No orders yet</div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {mockOrders.map(order => (
                      <div key={order.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-brand-navy text-sm">{order.id}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{order.date} · {order.items} item(s)</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className={`badge ${statusColor[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status}</span>
                          <span className="font-semibold text-brand-navy text-sm">{formatPrice(order.total)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'profile' && (
              <div className="card p-6">
                <h2 className="font-semibold text-brand-navy mb-5">Profile Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                    <input className="input-field" defaultValue={user?.name} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                    <input className="input-field" defaultValue={user?.email} disabled />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                    <input className="input-field" defaultValue={user?.phone || ''} />
                  </div>
                </div>
                <button className="btn-primary mt-5">Save Changes</button>
              </div>
            )}

            {(tab === 'wishlist' || tab === 'addresses') && (
              <div className="card p-12 text-center text-gray-400">
                <p>Feature coming soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
