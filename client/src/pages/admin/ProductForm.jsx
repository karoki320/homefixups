import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FiUpload, FiX, FiSave, FiArrowLeft } from 'react-icons/fi'
import { categories, products } from '../../data/products'
import toast from 'react-hot-toast'

export default function AdminProductForm() {
  const { id } = useParams()
  const isEdit = !!id
  const existing = isEdit ? products.find(p => p.id === parseInt(id)) : null
  const navigate = useNavigate()
  const [images, setImages] = useState(existing?.images || [])
  const [features, setFeatures] = useState(existing?.features || [''])
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: existing ? {
      name: existing.name, sku: existing.sku, category: existing.category,
      subcategory: existing.subcategory, price: existing.price,
      originalPrice: existing.originalPrice, stock: existing.stock,
      description: existing.description, is_featured: existing.featured, is_new: existing.new,
    } : {}
  })

  const onSubmit = async (data) => {
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 800)) // Simulate API
    toast.success(isEdit ? 'Product updated!' : 'Product created!')
    navigate('/admin/products')
    setSubmitting(false)
  }

  const addFeature = () => setFeatures(f => [...f, ''])
  const removeFeature = (i) => setFeatures(f => f.filter((_, idx) => idx !== i))
  const updateFeature = (i, val) => setFeatures(f => f.map((v, idx) => idx === i ? val : v))

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate('/admin/products')} className="p-2 text-gray-500 hover:text-brand-navy transition-colors">
          <FiArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <p className="text-gray-400 text-sm">{isEdit ? `Editing: ${existing?.name}` : 'Fill in the product details below'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Basic Information</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Product Name *</label>
                  <input {...register('name', { required: 'Name required' })} className="input-field" placeholder="e.g. Luxury Rain Shower System" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">SKU *</label>
                    <input {...register('sku', { required: 'SKU required' })} className="input-field" placeholder="HFU-SHW-001" />
                    {errors.sku && <p className="text-red-500 text-xs mt-1">{errors.sku.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Sub-category</label>
                    <input {...register('subcategory')} className="input-field" placeholder="e.g. Rain Showers" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Description</label>
                  <textarea {...register('description')} rows={4} className="input-field resize-none" placeholder="Detailed product description..." />
                </div>
              </div>
            </div>

            {/* Pricing & Stock */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Pricing & Inventory</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Sale Price (KSh) *</label>
                  <input {...register('price', { required: 'Price required', min: 1 })} type="number" className="input-field" />
                  {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Original Price (KSh)</label>
                  <input {...register('originalPrice')} type="number" className="input-field" placeholder="Leave blank if no discount" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Stock Quantity *</label>
                  <input {...register('stock', { required: 'Stock required', min: 0 })} type="number" className="input-field" />
                  {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>}
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Key Features</h3>
              <div className="space-y-2">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      value={f}
                      onChange={e => updateFeature(i, e.target.value)}
                      className="input-field"
                      placeholder={`Feature ${i + 1}`}
                    />
                    <button type="button" onClick={() => removeFeature(i)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                      <FiX className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button type="button" onClick={addFeature} className="text-sm text-brand-green font-medium hover:underline">+ Add Feature</button>
              </div>
            </div>

            {/* Specifications */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Specifications</h3>
              <p className="text-xs text-gray-400 mb-3">Add key-value pairs for product specifications</p>
              <div className="space-y-2">
                {['Material', 'Finish', 'Size', 'Warranty'].map(key => (
                  <div key={key} className="grid grid-cols-2 gap-2">
                    <input className="input-field" defaultValue={key} placeholder="Spec name" />
                    <input className="input-field" defaultValue={existing?.specifications?.[key] || ''} placeholder="Value" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Category */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Category</h3>
              <select {...register('category', { required: 'Category required' })} className="input-field">
                <option value="">Select category</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
            </div>

            {/* Status */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Status & Labels</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input {...register('is_active')} type="checkbox" defaultChecked className="accent-brand-green w-4 h-4" />
                  <span className="text-sm text-gray-700">Active (visible on store)</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input {...register('is_featured')} type="checkbox" className="accent-brand-green w-4 h-4" />
                  <span className="text-sm text-gray-700">Featured product</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input {...register('is_new')} type="checkbox" className="accent-brand-green w-4 h-4" />
                  <span className="text-sm text-gray-700">Mark as new arrival</span>
                </label>
              </div>
            </div>

            {/* Images */}
            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy mb-4">Product Images</h3>
              {images.length > 0 && (
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {images.map((img, i) => (
                    <div key={i} className="relative group">
                      <img src={img} alt="" className="w-full h-20 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => setImages(imgs => imgs.filter((_, idx) => idx !== i))}
                        className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >×</button>
                    </div>
                  ))}
                </div>
              )}
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-4 cursor-pointer hover:border-brand-green transition-colors">
                <FiUpload className="w-6 h-6 text-gray-400 mb-2" />
                <span className="text-xs text-gray-500">Upload images</span>
                <input type="file" multiple accept="image/*" className="hidden" onChange={e => {
                  const urls = Array.from(e.target.files).map(f => URL.createObjectURL(f))
                  setImages(prev => [...prev, ...urls])
                }} />
              </label>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2">
              <button type="submit" disabled={submitting} className="btn-primary flex items-center justify-center gap-2 disabled:opacity-60">
                <FiSave className="w-4 h-4" />
                {submitting ? 'Saving...' : isEdit ? 'Update Product' : 'Create Product'}
              </button>
              <button type="button" onClick={() => navigate('/admin/products')} className="btn-outline">
                Cancel
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
