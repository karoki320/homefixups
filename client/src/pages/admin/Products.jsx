import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiEye, FiToggleLeft, FiToggleRight } from 'react-icons/fi'
import { products as mockProducts, categories, formatPrice } from '../../data/products'
import toast from 'react-hot-toast'

export default function AdminProducts() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [productList, setProductList] = useState(mockProducts)
  const [deleteId, setDeleteId] = useState(null)

  const filtered = productList.filter(p => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
    const matchCat = !categoryFilter || p.category === categoryFilter
    return matchSearch && matchCat
  })

  const toggleActive = (id) => {
    setProductList(list => list.map(p => p.id === id ? { ...p, active: !p.active } : p))
    toast.success('Product status updated')
  }

  const deleteProduct = (id) => {
    setProductList(list => list.filter(p => p.id !== id))
    setDeleteId(null)
    toast.success('Product deleted')
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Products</h2>
          <p className="text-gray-400 text-sm">{productList.length} total products</p>
        </div>
        <Link to="/admin/products/new" className="btn-primary flex items-center gap-2 self-start">
          <FiPlus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-9"
            placeholder="Search by name or SKU..."
          />
        </div>
        <select
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Product', 'SKU', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={product.images[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-brand-navy truncate max-w-[200px]">{product.name}</p>
                        <p className="text-xs text-gray-400">{product.subcategory}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500 font-mono">{product.sku}</td>
                  <td className="px-4 py-3">
                    <span className="badge bg-gray-100 text-gray-600 capitalize">{product.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-brand-navy">{formatPrice(product.price)}</p>
                      {product.originalPrice && <p className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</p>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${product.stock === 0 ? 'bg-red-100 text-red-600' : product.stock <= 5 ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-700'}`}>
                      {product.stock === 0 ? 'Out of stock' : `${product.stock} units`}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${product.active === false ? 'bg-gray-100 text-gray-500' : 'bg-green-100 text-green-700'}`}>
                      {product.active === false ? 'Inactive' : 'Active'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link to={`/products/${product.id}`} target="_blank" className="p-1.5 text-gray-400 hover:text-brand-navy rounded transition-colors" title="View">
                        <FiEye className="w-4 h-4" />
                      </Link>
                      <Link to={`/admin/products/${product.id}/edit`} className="p-1.5 text-gray-400 hover:text-brand-green rounded transition-colors" title="Edit">
                        <FiEdit2 className="w-4 h-4" />
                      </Link>
                      <button onClick={() => toggleActive(product.id)} className="p-1.5 text-gray-400 hover:text-brand-navy rounded transition-colors" title="Toggle status">
                        {product.active === false ? <FiToggleLeft className="w-4 h-4" /> : <FiToggleRight className="w-4 h-4" />}
                      </button>
                      <button onClick={() => setDeleteId(product.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded transition-colors" title="Delete">
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={7} className="text-center py-12 text-gray-400 text-sm">No products found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="font-semibold text-brand-navy text-lg mb-2">Delete Product?</h3>
            <p className="text-gray-500 text-sm mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-outline flex-1">Cancel</button>
              <button onClick={() => deleteProduct(deleteId)} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
