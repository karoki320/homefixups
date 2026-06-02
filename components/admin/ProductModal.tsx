'use client'

import { useState, useEffect } from 'react'
import { FiX, FiUpload, FiSave } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import type { Product, Category } from '@/types'

interface Props {
  product?: Product | null
  categories: Category[]
  onClose: () => void
  onSaved: () => void
}

export default function ProductModal({ product: editing, categories, onClose, onSaved }: Props) {
  const supabase = createClient()

  const [name, setName]           = useState(editing?.name ?? '')
  const [slug, setSlug]           = useState(editing?.slug ?? '')
  const [description, setDesc]    = useState(editing?.description ?? '')
  const [price, setPrice]         = useState(String(editing?.price ?? ''))
  const [originalPrice, setOrig]  = useState(String(editing?.original_price ?? ''))
  const [stock, setStock]         = useState(String(editing?.stock ?? '0'))
  const [sku, setSku]             = useState(editing?.sku ?? '')
  const [categoryId, setCatId]    = useState(editing?.category_id ?? '')
  const [isActive, setIsActive]   = useState(editing?.is_active ?? true)
  const [isFeatured, setFeatured] = useState(editing?.is_featured ?? false)
  const [isNew, setIsNew]         = useState(editing?.is_new ?? false)
  const [images, setImages]       = useState<string[]>(editing?.images ?? [])
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving]       = useState(false)

  // Auto-generate slug from name
  useEffect(() => {
    if (!editing) {
      setSlug(name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))
    }
  }, [name, editing])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const toastId = toast.loading('Uploading image...')
    try {
      const ext  = file.name.split('.').pop()
      const path = `products/${Date.now()}.${ext}`
      const { error: upErr } = await supabase.storage.from('product-images').upload(path, file, { upsert: true })
      if (upErr) throw upErr
      const { data } = supabase.storage.from('product-images').getPublicUrl(path)
      setImages(prev => [...prev, data.publicUrl])
      toast.dismiss(toastId)
      toast.success('Image uploaded!')
    } catch (err: any) {
      toast.dismiss(toastId)
      toast.error(`Upload failed: ${err.message}`, { duration: 6000 })
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !slug || !price || !categoryId) return toast.error('Fill in all required fields')
    setSaving(true)
    const payload = {
      name, slug,
      description: description || null,
      price: Number(price),
      original_price: originalPrice ? Number(originalPrice) : null,
      stock: Number(stock),
      sku: sku || null,
      category_id: categoryId,
      is_active: isActive,
      is_featured: isFeatured,
      is_new: isNew,
      images,
    }
    const { error } = editing
      ? await supabase.from('products').update(payload).eq('id', editing.id)
      : await supabase.from('products').insert(payload)
    if (error) {
      toast.error(`Failed: ${error.message}`, { duration: 6000 })
    } else {
      toast.success(editing ? 'Product updated!' : 'Product created!')
      onSaved()
      onClose()
    }
    setSaving(false)
  }

  const inp = 'input w-full text-sm'
  const lbl = 'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5'

  return (
    <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="min-h-full flex items-start justify-center p-4 py-8">
        <div className="w-full max-w-2xl rounded-2xl overflow-hidden" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b sticky top-0 z-10" style={{ background: '#1a1a1a', borderColor: '#2a2a2a' }}>
            <h2 className="font-semibold text-white">{editing ? 'Edit Product' : 'New Product'}</h2>
            <button onClick={onClose} className="p-2 text-gray-luxury hover:text-white transition-colors rounded-lg hover:bg-white/10">
              <FiX className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSave} className="p-6 space-y-5">
            {/* Name + Slug */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={lbl}>Product Name *</label>
                <input value={name} onChange={e => setName(e.target.value)} required className={inp} placeholder="Chrome Shower Head" />
              </div>
              <div>
                <label className={lbl}>Slug *</label>
                <input value={slug} onChange={e => setSlug(e.target.value)} required className={inp} placeholder="chrome-shower-head" />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className={lbl}>Description</label>
              <textarea value={description} onChange={e => setDesc(e.target.value)} rows={3}
                className="input w-full text-sm resize-none" placeholder="Product description..." />
            </div>

            {/* Price + Original + Stock */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className={lbl}>Price (KSh) *</label>
                <input type="number" value={price} onChange={e => setPrice(e.target.value)} required min="0" className={inp} />
              </div>
              <div>
                <label className={lbl}>Original Price</label>
                <input type="number" value={originalPrice} onChange={e => setOrig(e.target.value)} min="0" className={inp} placeholder="Before discount" />
              </div>
              <div>
                <label className={lbl}>Stock</label>
                <input type="number" value={stock} onChange={e => setStock(e.target.value)} min="0" className={inp} />
              </div>
            </div>

            {/* SKU + Category */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={lbl}>SKU</label>
                <input value={sku} onChange={e => setSku(e.target.value)} className={inp} placeholder="HFX-001" />
              </div>
              <div>
                <label className={lbl}>Category *</label>
                <select value={categoryId} onChange={e => setCatId(e.target.value)} required className={inp}>
                  <option value="">Select category...</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>

            {/* Image upload */}
            <div>
              <label className={lbl}>Images</label>
              {images.length > 0 && (
                <div className="flex gap-2 flex-wrap mb-3">
                  {images.map((url, i) => (
                    <div key={i} className="relative group">
                      <img src={url} alt="" className="w-16 h-16 object-cover rounded-xl border" style={{ borderColor: '#2a2a2a' }} />
                      <button type="button" onClick={() => setImages(prev => prev.filter((_, idx) => idx !== i))}
                        className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <label className={`flex items-center gap-2 cursor-pointer px-4 py-3 rounded-xl border-2 border-dashed text-sm transition-colors ${uploading ? 'opacity-60 cursor-wait' : 'hover:border-green/50 hover:text-green'}`}
                style={{ borderColor: '#2a2a2a', color: '#8a8a8a' }}>
                {uploading
                  ? <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> Uploading...</>
                  : <><FiUpload className="w-4 h-4" /> Upload Image</>
                }
                <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="hidden" />
              </label>
            </div>

            {/* Toggles */}
            <div className="flex flex-wrap gap-5 pt-1">
              {[
                { label: 'Active (visible in store)', state: isActive,   set: setIsActive },
                { label: 'Featured on homepage',      state: isFeatured, set: setFeatured },
                { label: 'Mark as New Arrival',       state: isNew,      set: setIsNew },
              ].map(({ label, state, set }) => (
                <label key={label} className="flex items-center gap-2 cursor-pointer text-sm text-gray-luxury hover:text-white transition-colors">
                  <input type="checkbox" checked={state} onChange={e => set(e.target.checked)} className="accent-green w-4 h-4" />
                  {label}
                </label>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2 border-t" style={{ borderColor: '#2a2a2a' }}>
              <button type="button" onClick={onClose} className="flex-1 btn-outline py-3">Cancel</button>
              <button type="submit" disabled={saving} className="flex-1 btn-primary py-3 disabled:opacity-60 flex items-center justify-center gap-2">
                {saving
                  ? <><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg> Saving...</>
                  : <><FiSave className="w-4 h-4" /> {editing ? 'Update' : 'Create'} Product</>
                }
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
