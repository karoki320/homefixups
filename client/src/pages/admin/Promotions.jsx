import { useState } from 'react'
import { FiPlus, FiTrash2, FiToggleLeft, FiToggleRight } from 'react-icons/fi'
import toast from 'react-hot-toast'

const mockPromos = [
  { id: '1', code: 'WELCOME10', name: 'Welcome Discount', type: 'percentage', value: 10, min_order_amount: 5000, max_uses: 100, used_count: 23, is_active: true, expires_at: '2024-12-31' },
  { id: '2', code: 'SAVE5000', name: 'Flat KSh 5,000 Off', type: 'fixed', value: 5000, min_order_amount: 50000, max_uses: 50, used_count: 12, is_active: true, expires_at: '2024-06-30' },
  { id: '3', code: 'FREESHIP', name: 'Free Shipping', type: 'free_shipping', value: 0, min_order_amount: 20000, max_uses: null, used_count: 45, is_active: false, expires_at: null },
]

export default function AdminPromotions() {
  const [promos, setPromos] = useState(mockPromos)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ code: '', name: '', type: 'percentage', value: '', min_order_amount: '', max_uses: '', expires_at: '' })

  const togglePromo = (id) => {
    setPromos(p => p.map(pr => pr.id === id ? { ...pr, is_active: !pr.is_active } : pr))
    toast.success('Promotion updated')
  }

  const deletePromo = (id) => {
    setPromos(p => p.filter(pr => pr.id !== id))
    toast.success('Promotion deleted')
  }

  const createPromo = () => {
    setPromos(p => [...p, { ...form, id: Date.now().toString(), used_count: 0, is_active: true, value: +form.value, min_order_amount: +form.min_order_amount }])
    setShowForm(false)
    setForm({ code: '', name: '', type: 'percentage', value: '', min_order_amount: '', max_uses: '', expires_at: '' })
    toast.success('Promotion created')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Promotions & Coupons</h2>
          <p className="text-gray-400 text-sm">{promos.length} promotions</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-4 h-4" /> Create Promotion
        </button>
      </div>

      {/* Create form */}
      {showForm && (
        <div className="card p-5">
          <h3 className="font-semibold text-brand-navy mb-4">New Promotion</h3>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Coupon Code</label>
              <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} className="input-field" placeholder="e.g. SUMMER20" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Promotion Name</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" placeholder="e.g. Summer Sale" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Type</label>
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-field">
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (KSh)</option>
                <option value="free_shipping">Free Shipping</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Value</label>
              <input value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} type="number" className="input-field" placeholder={form.type === 'percentage' ? '10 (%)' : '5000 (KSh)'} />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Min Order Amount (KSh)</label>
              <input value={form.min_order_amount} onChange={e => setForm(f => ({ ...f, min_order_amount: e.target.value }))} type="number" className="input-field" placeholder="0" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Expiry Date</label>
              <input value={form.expires_at} onChange={e => setForm(f => ({ ...f, expires_at: e.target.value }))} type="date" className="input-field" />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
            <button onClick={createPromo} className="btn-primary">Create Promotion</button>
          </div>
        </div>
      )}

      {/* List */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Code', 'Name', 'Type', 'Value', 'Min Order', 'Used', 'Expires', 'Active', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {promos.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3"><code className="bg-gray-100 text-brand-navy px-2 py-0.5 rounded text-xs font-mono">{p.code}</code></td>
                  <td className="px-4 py-3 text-sm text-gray-700">{p.name}</td>
                  <td className="px-4 py-3"><span className="badge bg-blue-50 text-blue-600 capitalize">{p.type.replace('_',' ')}</span></td>
                  <td className="px-4 py-3 text-sm font-medium text-brand-navy">{p.type === 'percentage' ? `${p.value}%` : p.type === 'fixed' ? `KSh ${p.value.toLocaleString()}` : 'Free'}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">KSh {(p.min_order_amount || 0).toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{p.used_count}{p.max_uses ? `/${p.max_uses}` : ''}</td>
                  <td className="px-4 py-3 text-xs text-gray-400">{p.expires_at || '—'}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => togglePromo(p.id)} className={`${p.is_active ? 'text-brand-green' : 'text-gray-400'} hover:opacity-80 transition-colors`}>
                      {p.is_active ? <FiToggleRight className="w-6 h-6" /> : <FiToggleLeft className="w-6 h-6" />}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => deletePromo(p.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
