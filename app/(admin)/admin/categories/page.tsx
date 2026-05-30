'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { FiPlus, FiEdit2, FiTrash2, FiX, FiUpload, FiLink } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { Category } from '@/types'

const S = {
  card:   { background: '#1a1a1a', border: '1px solid #2a2a2a' },
  modal:  { background: '#111111', border: '1px solid #2a2a2a' },
  header: { borderBottom: '1px solid #2a2a2a' },
  footer: { borderTop: '1px solid #2a2a2a' },
  label:  'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5',
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading]   = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing]   = useState<Category | null>(null)
  const [name, setName]         = useState('')
  const [slug, setSlug]         = useState('')
  const [desc, setDesc]         = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving]     = useState(false)
  const urlRef = useRef<HTMLInputElement>(null)

  const fetchCats = async () => {
    setLoading(true)
    const { data } = await createClient().from('categories').select('*').order('name')
    setCategories(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchCats() }, [])

  const openModal = (cat?: Category) => {
    setEditing(cat ?? null)
    setName(cat?.name ?? '')
    setSlug(cat?.slug ?? '')
    setDesc(cat?.description ?? '')
    setImageUrl(cat?.image_url ?? '')
    setModalOpen(true)
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { toast.error('Select an image file'); return }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return }

    setUploading(true)
    const toastId = toast.loading('Uploading image...')
    const supabase = createClient()
    const ext  = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `categories/${Date.now()}.${ext}`
    const { error } = await supabase.storage.from('product-images').upload(path, file, { upsert: false })
    if (error) {
      toast.dismiss(toastId)
      toast.error(`Upload failed: ${error.message}`, { duration: 6000 })
      console.error('Upload error:', error)
      setUploading(false)
      e.target.value = ''
      return
    }
    const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(path)
    setImageUrl(publicUrl)
    setUploading(false)
    toast.dismiss(toastId)
    toast.success('Image uploaded successfully!', { duration: 3000 })
    e.target.value = ''
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return toast.error('Name is required')
    if (!slug.trim()) return toast.error('Slug is required')
    setSaving(true)
    const supabase = createClient()
    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      description: desc.trim() || null,
      image_url: imageUrl.trim() || null,
    }
    console.log('Saving category payload:', payload)
    const { data, error } = editing
      ? await supabase.from('categories').update(payload).eq('id', editing.id).select()
      : await supabase.from('categories').insert(payload).select()
    if (error) {
      console.error('Category save error:', error)
      toast.error(`Failed: ${error.message}`, { duration: 6000 })
      setSaving(false)
      return
    }
    console.log('Category saved:', data)
    toast.success(editing ? 'Category updated!' : 'Category created!')
    setModalOpen(false)
    setSaving(false)
    fetchCats()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? Products will become uncategorized.')) return
    const { error } = await createClient().from('categories').delete().eq('id', id)
    if (error) { toast.error('Failed to delete'); return }
    toast.success('Deleted')
    fetchCats()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Categories</h1>
          <p className="text-gray-luxury text-sm">{categories.length} categories</p>
        </div>
        <button onClick={() => openModal()} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-4 h-4" /> Add Category
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden" style={S.card}>
        <table className="w-full text-sm">
          <thead style={{ background: '#111', borderBottom: '1px solid #2a2a2a' }}>
            <tr>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Image</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Name</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Slug</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Description</th>
              <th className="text-right px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(4)].map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #2a2a2a' }}>
                  <td colSpan={5} className="px-5 py-4">
                    <div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} />
                  </td>
                </tr>
              ))
            ) : categories.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-12 text-gray-luxury">No categories yet. Add one to get started.</td></tr>
            ) : categories.map((cat, idx) => (
              <tr key={cat.id} style={{ borderBottom: idx < categories.length - 1 ? '1px solid #2a2a2a' : 'none' }}
                className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0" style={{ background: '#2a2a2a' }}>
                    {cat.image_url && (
                      <Image src={cat.image_url} alt={cat.name} width={40} height={40} className="object-cover w-full h-full" />
                    )}
                  </div>
                </td>
                <td className="px-5 py-4 font-medium text-white">{cat.name}</td>
                <td className="px-5 py-4 font-mono text-xs text-gray-luxury">{cat.slug}</td>
                <td className="px-5 py-4 text-gray-luxury max-w-xs truncate">{cat.description ?? '—'}</td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => openModal(cat)}
                      className="p-2 text-gray-luxury hover:text-green hover:bg-green/10 rounded-lg transition-colors">
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(cat.id)}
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

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto">
          <div className="min-h-full flex items-start justify-center p-4 py-8">
            <div className="rounded-2xl w-full max-w-md shadow-2xl" style={S.modal}>
              {/* Sticky header */}
              <div className="flex items-center justify-between p-5 sticky top-0 z-10 rounded-t-2xl" style={{ ...S.header, background: '#111111' }}>
                <h2 className="font-semibold text-white">{editing ? 'Edit Category' : 'Add Category'}</h2>
                <button onClick={() => setModalOpen(false)} className="p-2 text-gray-luxury hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Form body */}
              <form onSubmit={handleSave}>
                <div className="p-5 space-y-4">
                  <div>
                    <label className={S.label}>Name *</label>
                    <input value={name} onChange={e => { setName(e.target.value); if (!editing) setSlug(slugify(e.target.value)) }}
                      required className="input w-full" placeholder="e.g. Shower Systems" />
                  </div>
                  <div>
                    <label className={S.label}>Slug *</label>
                    <input value={slug} onChange={e => setSlug(e.target.value)} required className="input w-full font-mono text-sm" />
                  </div>
                  <div>
                    <label className={S.label}>Description</label>
                    <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={2} className="input w-full resize-none" />
                  </div>
                  <div>
                    <label className={S.label}>Category Image</label>
                    {imageUrl && (
                      <div className="relative w-full h-32 rounded-lg overflow-hidden mb-2" style={{ background: '#2a2a2a' }}>
                        <Image src={imageUrl} alt="Category" fill className="object-cover" />
                        <button type="button" onClick={() => setImageUrl('')}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                          ×
                        </button>
                      </div>
                    )}
                    <label className={`flex items-center justify-center gap-2 py-3 rounded-lg border border-dashed cursor-pointer text-sm transition-colors w-full ${uploading ? 'opacity-50 cursor-not-allowed border-white/10 text-gray-luxury' : 'border-white/20 hover:border-green text-gray-luxury hover:text-green'}`}>
                      {uploading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin text-green" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                          </svg>
                          Uploading...
                        </>
                      ) : (
                        <><FiUpload className="w-4 h-4" /> Upload Image</>
                      )}
                      <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} className="hidden" />
                    </label>
                    <div className="flex gap-2 mt-2">
                      <input ref={urlRef} type="url" placeholder="Or paste image URL"
                        className="input flex-1 text-sm"
                        onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), setImageUrl((e.target as HTMLInputElement).value.trim()))} />
                      <button type="button"
                        onClick={() => setImageUrl(urlRef.current?.value.trim() ?? '')}
                        className="px-3 py-2 rounded-lg text-sm border border-white/20 text-gray-luxury hover:text-green hover:border-green transition-colors flex items-center gap-1">
                        <FiLink className="w-3.5 h-3.5" /> Set
                      </button>
                    </div>
                  </div>
                </div>

                {/* Sticky footer with buttons */}
                <div className="flex gap-3 p-5" style={S.footer}>
                  <button type="button" onClick={() => setModalOpen(false)} className="flex-1 btn-outline py-3">Cancel</button>
                  <button type="submit" disabled={saving} className="flex-1 btn-primary py-3 disabled:opacity-60">
                    {saving ? 'Saving...' : editing ? 'Update Category' : 'Create Category'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
