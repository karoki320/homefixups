import { useState } from 'react'
import { FiAlertTriangle, FiEdit2, FiSave } from 'react-icons/fi'
import { products as mockProducts, formatPrice } from '../../data/products'
import toast from 'react-hot-toast'

export default function AdminInventory() {
  const [inventory, setInventory] = useState(mockProducts)
  const [editingId, setEditingId] = useState(null)
  const [editStock, setEditStock] = useState(0)

  const startEdit = (p) => { setEditingId(p.id); setEditStock(p.stock) }
  const saveEdit = (id) => {
    setInventory(inv => inv.map(p => p.id === id ? { ...p, stock: editStock } : p))
    setEditingId(null)
    toast.success('Stock updated')
  }

  const lowStock = inventory.filter(p => p.stock <= 5)
  const outOfStock = inventory.filter(p => p.stock === 0)

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-semibold text-brand-navy text-lg">Inventory Management</h2>
        <p className="text-gray-400 text-sm">Track and update product stock levels</p>
      </div>

      {/* Alert summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 bg-red-50 border border-red-100">
          <p className="text-2xl font-bold text-red-600">{outOfStock.length}</p>
          <p className="text-sm text-red-500 mt-0.5">Out of Stock</p>
        </div>
        <div className="card p-4 bg-orange-50 border border-orange-100">
          <p className="text-2xl font-bold text-orange-600">{lowStock.length}</p>
          <p className="text-sm text-orange-500 mt-0.5">Low Stock (≤5)</p>
        </div>
        <div className="card p-4 bg-green-50 border border-green-100">
          <p className="text-2xl font-bold text-brand-green">{inventory.length - lowStock.length}</p>
          <p className="text-sm text-brand-green mt-0.5">Well Stocked</p>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inventory.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {p.stock === 0 && <FiAlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />}
                      {p.stock > 0 && p.stock <= 5 && <FiAlertTriangle className="w-4 h-4 text-orange-400 flex-shrink-0" />}
                      <span className="text-sm font-medium text-brand-navy">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-mono text-gray-500">{p.sku}</td>
                  <td className="px-4 py-3"><span className="badge bg-gray-100 text-gray-600 capitalize">{p.category}</span></td>
                  <td className="px-4 py-3 text-sm font-medium text-brand-navy">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3">
                    {editingId === p.id ? (
                      <input
                        type="number"
                        value={editStock}
                        onChange={e => setEditStock(+e.target.value)}
                        min={0}
                        className="w-20 px-2 py-1 border border-brand-green rounded-lg text-sm focus:outline-none"
                        autoFocus
                      />
                    ) : (
                      <span className="text-sm font-semibold text-brand-navy">{p.stock}</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${p.stock === 0 ? 'bg-red-100 text-red-600' : p.stock <= 5 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'}`}>
                      {p.stock === 0 ? 'Out of stock' : p.stock <= 5 ? 'Low' : 'In stock'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {editingId === p.id ? (
                      <button onClick={() => saveEdit(p.id)} className="p-1.5 text-brand-green hover:text-brand-green-dark transition-colors">
                        <FiSave className="w-4 h-4" />
                      </button>
                    ) : (
                      <button onClick={() => startEdit(p)} className="p-1.5 text-gray-400 hover:text-brand-navy transition-colors">
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                    )}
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
