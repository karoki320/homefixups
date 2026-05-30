'use client'

import { useState, useEffect, useRef } from 'react'
import { FiX, FiUpload, FiLink } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { Product, Category } from '@/types'

interface Props {
  product: Product | null
  categories: Category[]
  onClose: () => void
  onSave: () => void
}

const S = {
  modal:  { background: '#111111', border: '1px solid #2a2a2a' },
  header: { borderBottom: '1px solid #2a2a2a' },
  footer: { borderTop: '1px solid #2a2a2a' },
  label:  'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5',
}

export default function ProductModal({ product, categories, onClose, onSave }: Props) {
  const isEdit = !!product
  const [saving, setSaving]       = useState(false)
  const [uploading, setUploading] = useState(false)
  const urlRef = useRef<HTMLInputElement>(null)

  const [name, setName]           = useState(product?.name ?? '')
  const [slug, setSlug]           = useState(product?.slug ?? '')
  const [sku, setSku]             = useState(product?.sku ?? '')
  const [desc, setDesc]           = useState(product?.description ?? '')
  const [price, setPrice]         = useState(String(product?.price ?? ''))
  const [origPrice, setOrigPrice] = useState(String(product?.original_price ?? ''))
  const [stock, setStock]         = useState(String(product?.stock ?? '0'))
  const [categoryId, setCategoryId] = useState(product?.category_id ?? '')
  const [isActive, setIsActive]   = useState(product?.is_active ?? true)
  const [isFeatured, setIsFeatured] = useState(product?.is_featured ?? false)
  const [isNew, setIsNew]         = useState(product?.is_new ?? false)
  const [images, setImages]       = useState<string[]>(product?.images ?? [])

  useEffect(() => {
    if (!isEdit) setSlug(slugify(name))
  }, [name, isEdit])

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file'); return }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return }

    setUploading(true)
    const toastId = toast.loading('Uploading image...')
    const supabase = createClient()
    const ext  = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `products/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`

    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(path, file, { cacheControl: '3600', upsert: false })

    if (uploadError) {
      toast.dismiss(toastId)
      toast.error(`Upload failed: ${uploadError.message}`, { duration: 6000 })
      console.error('Upload error:', uploadError)
      setUploading(false)
      e.target.value = ''
      return
    }

    const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(path)
    setImages(prev => [...prev, publicUrl])
    setUploading(false)
    toast.dismiss(toastId)
    toast.success('Image uploaded successfully!', { duration: 3000 })
    e.target.value = ''
  }

  const addImageUrl = () => {
    const val = urlRef.current?.value.trim()
    if (!val) return
    if (!val.startsWith('http')) { toast.error('Enter a valid URL starting with http'); return }
    setImages(prev => [...prev, val])
    if (urlRef.current) urlRef.current.value = ''
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !price || !categoryId) return toast.error('Name, price and category are required')
    setSaving(true)
    const supabase = createClient()
    const payload = {
      name, slug, sku: sku || null, description: desc || null,
      price: Number(price),
      original_price: origPrice ? Number(origPrice) : null,
      stock: Number(stock),
      category_id: categoryId,
      is_active: isActive, is_featured: isFeatured, is_new: isNew,
      images: images.length ? images : [],
    }
    const { error } = isEdit
      ? await supabase.from('products').update(payload).eq('id', product!.id)
      : await supabase.from('products').insert(payload)

    if (error) { toast.error(error.message); setSaving(false); return }
    toast.success(isEdit ? 'Product updated!' : 'Product created!')
    onSave()
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="rounded-2xl w-full max-w-2xl shadow-2xl my-8" style={S.modal}>
        <div className="flex items-center justify-between p-6 sticky top-0 z-10 rounded-t-2xl" style={{ ...S.header, background: '#111111' }}>
          <h2 className="font-semibold text-white text-lg">{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <button onClick={onClose} className="p-2 text-gray-luxury hover:text-white rounded-lg hover:bg-white/5 transition-colors">
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={S.label}>Product Name *</label>
              <input value={name} onChange={e => setName(e.target.value)} required className="input w-full" placeholder="e.g. Chrome Shower Set" />
            </div>
            <div>
              <label className={S.label}>Slug *</label>
              <input value={slug} onChange={e => setSlug(e.target.value)} required className="input w-full font-mono text-sm" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className={S.label}>SKU</label>
              <input value={sku} onChange={e => setSku(e.target.value)} className="input w-full" placeholder="HFU-001" />
            </div>
            <div>
              <label className={S.label}>Category *</label>
              <select value={categoryId} onChange={e => setCategoryId(e.target.value)} required className="input w-full">
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className={S.label}>Description</label>
            <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} className="input w-full resize-none" placeholder="Product description..." />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className={S.label}>Price (KSh) *</label>
              <input type="number" value={price} onChange={e => setPrice(e.target.value)} required min="0" className="input w-full" />
            </div>
            <div>
              <label className={S.label}>Original Price</label>
              <input type="number" value={origPrice} onChange={e => setOrigPrice(e.target.value)} min="0" className="input w-full" placeholder="For sale price" />
            </div>
            <div>
              <label className={S.label}>Stock *</label>
              <input type="number" value={stock} onChange={e => setStock(e.target.value)} required min="0" className="input w-full" />
            </div>
          </div>

          <div>
            <label className={S.label}>Product Images</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {images.map((img, i) => (
                <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden" style={{ background: '#2a2a2a' }}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                    className="absolute top-0.5 right-0.5 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    x
                  </button>
                </div>
              ))}
              <label className={`w-16 h-16 rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors ${uploading ? 'opacity-50 cursor-not-allowed border-green/40 text-green' : 'border-white/20 hover:border-green text-gray-luxury hover:text-green'}`}>
                {uploading ? (
                  <svg className="w-5 h-5 animate-spin text-green" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                  </svg>
                ) : (
                  <>
                    <FiUpload className="w-4 h-4 mb-0.5" />
                    <span className="text-[10px]">Upload</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="hidden" />
              </label>
            </div>
            <div className="flex gap-2">
              <input ref={urlRef} type="url" placeholder="Or paste image URL and press Add"
                className="input flex-1 text-sm" onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addImageUrl())} />
              <button type="button" onClick={addImageUrl}
                className="px-3 py-2 rounded-lg text-sm border border-white/20 text-gray-luxury hover:text-green hover:border-green transition-colors flex items-center gap-1">
                <FiLink className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            <p className="text-xs text-gray-luxury mt-2">If upload fails, create a <span className="text-green font-mono">product-images</span> bucket in Supabase Storage (set to Public).</p>
          </div>

          <div className="flex flex-wrap gap-5 pt-1">
            {[
              { label: 'Active (visible in store)', state: isActive,   set: setIsActive },
              { label: 'Featured on homepage',      state: isFeatured, set: setIsFeatured },
              { label: 'Mark as New Arrival',       state: isNew,      set: setIsNew },
            ].map(({ label, state, set }) => (
              <label key={label} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={state} onChange={e => set(e.target.checked)} className="w-4 h-4 accent-green" />
                <span className="text-sm text-gray-luxury">{label}</span>
              </label>
            ))}
          </div>
        </form>

        <div className="flex gap-3 p-6" style={S.footer}>
          <button onClick={onClose} className="flex-1 btn-outline py-2.5">Cancel</button>
          <button onClick={handleSave} disabled={saving} className="flex-1 btn-primary py-2.5 disabled:opacity-60">
            {saving ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
          </button>
        </div>
      </div>
    </div>
  )
}
