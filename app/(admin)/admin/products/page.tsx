'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiAlertTriangle } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { formatPrice } from '@/lib/utils'
import toast from 'react-hot-toast'
import ProductModal from '@/components/admin/ProductModal'
import type { Product, Category } from '@/types'

const card  = { background: '#1a1a1a', border: '1px solid #2a2a2a' }
const thead = { background: '#111111', borderBottom: '1px solid #2a2a2a' }

export default function AdminProductsPage() {
  const [products, setProducts]     = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading]       = useState(true)
  const [search, setSearch]         = useState('')
  const [catFilter, setCatFilter]   = useState('')
  const [modalOpen, setModalOpen]   = useState(false)
  const [editing, setEditing]       = useState<Product | null>(null)
  const [deleteId, setDeleteId]     = useState<string | null>(null)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    let q = createClient().from('products').select('*, category:categories(id,name,slug)').order('created_at', { ascending: false })
    if (search)    q = q.ilike('name', `%${search}%`)
    if (catFilter) q = q.eq('category_id', catFilter)
    const { data } = await q
    setProducts((data as Product[]) ?? [])
    setLoading(false)
  }, [search, catFilter])

  useEffect(() => {
    createClient().from('categories').select('*').order('name').then(({ data }) => setCategories(data ?? []))
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  const handleDelete = async (id: string) => {
    const { error } = await createClient().from('products').delete().eq('id', id)
    if (error) { toast.error('Failed to delete product'); return }
    toast.success('Product deleted')
    setDeleteId(null)
    fetchAll()
  }

  const handleToggleActive = async (product: Product) => {
    await createClient().from('products').update({ is_active: !product.is_active }).eq('id', product.id)
    fetchAll()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-gray-luxury text-sm">{products.length} products</p>
        </div>
        <button onClick={() => { setEditing(null); setModalOpen(true) }} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-4 h-4" />
          <span className="hidden sm:inline">Add Product</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search products..." className="input w-full pl-9 text-sm" />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="input text-sm sm:w-44">
          <option value="">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Mobile: card grid */}
      <div className="lg:hidden grid sm:grid-cols-2 gap-3">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl p-4 animate-pulse" style={card}>
              <div className="aspect-square rounded-xl mb-3" style={{ background: '#2a2a2a' }} />
              <div className="h-4 rounded mb-2" style={{ background: '#2a2a2a' }} />
              <div className="h-3 rounded w-1/2" style={{ background: '#2a2a2a' }} />
            </div>
          ))
        ) : products.length === 0 ? (
          <p className="col-span-2 text-center py-10 text-gray-luxury text-sm">No products found</p>
        ) : products.map(product => (
          <div key={product.id} className="rounded-2xl overflow-hidden" style={card}>
            <div className="relative aspect-square" style={{ background: '#2a2a2a' }}>
              {product.images?.[0] && (
                <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
              )}
              <button onClick={() => handleToggleActive(product)}
                className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-semibold border ${
                  product.is_active ? 'bg-green/20 text-green border-green/30' : 'bg-black/60 text-gray-luxury border-white/10'
                }`}>
                {product.is_active ? 'Active' : 'Hidden'}
              </button>
            </div>
            <div className="p-3">
              <p className="font-medium text-white text-sm line-clamp-1 mb-0.5">{product.name}</p>
              <p className="text-xs text-gray-luxury mb-2">{product.category?.name ?? '—'}</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white text-sm">{formatPrice(product.price)}</p>
                  <p className={`text-xs ${product.stock === 0 ? 'text-red-400' : product.stock <= 5 ? 'text-orange-400' : 'text-gray-luxury'}`}>
                    {product.stock} in stock
                  </p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setEditing(product); setModalOpen(true) }}
                    className="p-2.5 text-gray-luxury hover:text-green hover:bg-green/10 rounded-xl transition-colors"
                    style={{ minHeight: '44px', minWidth: '44px' }}>
                    <FiEdit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => setDeleteId(product.id)}
                    className="p-2.5 text-gray-luxury hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                    style={{ minHeight: '44px', minWidth: '44px' }}>
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop: table */}
      <div className="hidden lg:block rounded-2xl overflow-hidden" style={card}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead style={thead}>
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Product</th>
                <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Category</th>
                <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Price</th>
                <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Stock</th>
                <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                    {[...Array(6)].map((_, j) => (
                      <td key={j} className="px-5 py-4"><div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} /></td>
                    ))}
                  </tr>
                ))
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-gray-luxury">No products found</td></tr>
              ) : products.map((product, idx) => (
                <tr key={product.id}
                  style={{ borderBottom: idx < products.length - 1 ? '1px solid #2a2a2a' : 'none' }}
                  className="hover:bg-white/2 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0" style={{ background: '#2a2a2a' }}>
                        {product.images?.[0] && (
                          <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white line-clamp-1">{product.name}</p>
                        {product.sku && <p className="text-xs text-gray-luxury">{product.sku}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-luxury">{product.category?.name ?? '—'}</td>
                  <td className="px-5 py-4">
                    <span className="font-semibold text-white">{formatPrice(product.price)}</span>
                    {product.original_price && (
                      <span className="text-xs text-gray-luxury line-through ml-1">{formatPrice(product.original_price)}</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`font-semibold ${product.stock === 0 ? 'text-red-400' : product.stock <= 5 ? 'text-orange-400' : 'text-white'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button onClick={() => handleToggleActive(product)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        product.is_active ? 'bg-green/10 text-green border-green/30' : 'bg-white/5 text-gray-luxury border-white/10'
                      }`}>
                      {product.is_active ? 'Active' : 'Hidden'}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => { setEditing(product); setModalOpen(true) }}
                        className="p-2 text-gray-luxury hover:text-green hover:bg-green/10 rounded-lg transition-colors">
                        <FiEdit2 className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteId(product.id)}
                        className="p-2 text-gray-luxury hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {deleteId && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="rounded-2xl p-6 w-full max-w-sm" style={card}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                <FiAlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-semibold text-white">Delete Product?</h3>
            </div>
            <p className="text-sm text-gray-luxury mb-6">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 btn-outline py-2.5">Cancel</button>
              <button onClick={() => handleDelete(deleteId)}
                className="flex-1 py-2.5 rounded-xl font-semibold text-red-400 border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition-colors">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <ProductModal
          product={editing}
          categories={categories}
          onClose={() => { setModalOpen(false); setEditing(null) }}
          onSaved={() => { setModalOpen(false); setEditing(null); fetchAll() }}
        />
      )}
    </div>
  )
}
