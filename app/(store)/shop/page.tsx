'use client'

import { Suspense, useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { FiFilter, FiX, FiChevronDown, FiSearch } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import ProductCard from '@/components/store/ProductCard'
import type { Product, Category } from '@/types'

const SORT_OPTIONS = [
  { label: 'Newest',          value: 'created_at:desc' },
  { label: 'Price: Low–High', value: 'price:asc' },
  { label: 'Price: High–Low', value: 'price:desc' },
  { label: 'Top Rated',       value: 'avg_rating:desc' },
  { label: 'Best Selling',    value: 'review_count:desc' },
]

const S = {
  card:   { background: '#1a1a1a', border: '1px solid #2a2a2a' },
  drawer: { background: '#111111' },
  label:  'block text-xs font-semibold uppercase tracking-wider mb-2',
}

function ShopContent() {
  const params = useSearchParams()
  const [products, setProducts]     = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading]       = useState(true)
  const [total, setTotal]           = useState(0)
  const [page, setPage]             = useState(1)
  const [filterOpen, setFilterOpen] = useState(false)

  const [category, setCategory] = useState(params.get('category') ?? '')
  const [search, setSearch]     = useState(params.get('search') ?? '')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sort, setSort]         = useState('created_at:desc')
  const [inStock, setInStock]   = useState(false)
  const [onSale, setOnSale]     = useState(params.get('sale') === 'true')
  const [isNew, setIsNew]       = useState(params.get('new') === 'true')

  const PER_PAGE = 12

  useEffect(() => {
    createClient().from('categories').select('*').order('name').then(({ data }) => setCategories(data ?? []))
  }, [])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const [sortCol, sortDir] = sort.split(':')
    const from = (page - 1) * PER_PAGE
    const to   = from + PER_PAGE - 1

    let q = supabase
      .from('products')
      .select('*, category:categories(id,name,slug)', { count: 'exact' })
      .eq('is_active', true)
      .order(sortCol, { ascending: sortDir === 'asc' })
      .range(from, to)

    if (category) q = q.eq('categories.slug', category)
    if (search)   q = q.ilike('name', `%${search}%`)
    if (minPrice) q = q.gte('price', Number(minPrice))
    if (maxPrice) q = q.lte('price', Number(maxPrice))
    if (inStock)  q = q.gt('stock', 0)
    if (onSale)   q = q.not('original_price', 'is', null)
    if (isNew)    q = q.eq('is_new', true)
    if (params.get('featured') === 'true') q = q.eq('is_featured', true)

    const { data, count } = await q
    setProducts((data as Product[]) ?? [])
    setTotal(count ?? 0)
    setLoading(false)
  }, [category, search, minPrice, maxPrice, sort, inStock, onSale, isNew, page, params])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  const clearFilters = () => {
    setCategory(''); setSearch(''); setMinPrice(''); setMaxPrice('')
    setInStock(false); setOnSale(false); setIsNew(false); setPage(1)
  }

  const totalPages = Math.ceil(total / PER_PAGE)
  const hasFilters = category || search || minPrice || maxPrice || inStock || onSale || isNew

  const FilterPanel = ({ onClose }: { onClose?: () => void }) => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className={`${S.label} text-gray-luxury`}>Search</label>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search products..." className="input w-full pl-9 text-sm" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className={`${S.label} text-gray-luxury`}>Category</label>
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" checked={category === ''} onChange={() => { setCategory(''); setPage(1) }} className="accent-green" />
            <span className="text-sm text-white/70">All Categories</span>
          </label>
          {categories.map(cat => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={category === cat.slug} onChange={() => { setCategory(cat.slug); setPage(1) }} className="accent-green" />
              <span className="text-sm text-white/70">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className={`${S.label} text-gray-luxury`}>Price Range (KSh)</label>
        <div className="flex gap-2">
          <input type="number" placeholder="Min" value={minPrice}
            onChange={e => { setMinPrice(e.target.value); setPage(1) }}
            className="input flex-1 text-sm py-2" />
          <input type="number" placeholder="Max" value={maxPrice}
            onChange={e => { setMaxPrice(e.target.value); setPage(1) }}
            className="input flex-1 text-sm py-2" />
        </div>
      </div>

      {/* Toggles */}
      <div>
        <label className={`${S.label} text-gray-luxury`}>Filter By</label>
        <div className="space-y-2">
          {[
            { label: 'In Stock Only', state: inStock, set: setInStock },
            { label: 'On Sale',       state: onSale,  set: setOnSale },
            { label: 'New Arrivals',  state: isNew,   set: setIsNew },
          ].map(({ label, state, set }) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={state} onChange={e => { set(e.target.checked); setPage(1) }} className="accent-green w-4 h-4" />
              <span className="text-sm text-white/70">{label}</span>
            </label>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button onClick={() => { clearFilters(); onClose?.() }}
          className="text-sm text-red-400 hover:text-red-300 flex items-center gap-1 transition-colors">
          <FiX className="w-4 h-4" /> Clear all filters
        </button>
      )}

      {onClose && (
        <button onClick={onClose} className="btn-primary w-full mt-2">
          Show {total} results
        </button>
      )}
    </div>
  )

  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-2">Browse</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-white">All Products</h1>
          <p className="text-gray-luxury text-sm mt-1">{total} products found</p>
        </div>

        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar — desktop */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="rounded-2xl p-5 sticky top-24" style={S.card}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-semibold text-white text-sm">Filters</h3>
                {hasFilters && <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300">Clear</button>}
              </div>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <button onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 text-sm font-medium text-white/70 border border-obsidian-border rounded-xl px-4 py-2.5 hover:border-green/50 hover:text-green transition-colors">
                <FiFilter className="w-4 h-4" />
                Filters
                {hasFilters && <span className="w-2 h-2 bg-green rounded-full" />}
              </button>
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-gray-luxury hidden sm:block">Sort:</span>
                <div className="relative">
                  <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
                    className="input text-sm py-2 pr-8 appearance-none cursor-pointer">
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <FiChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Grid */}
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={S.card}>
                    <div className="aspect-[4/3]" style={{ background: '#2a2a2a' }} />
                    <div className="p-4 space-y-3">
                      <div className="h-3 rounded w-1/3" style={{ background: '#2a2a2a' }} />
                      <div className="h-4 rounded w-3/4" style={{ background: '#2a2a2a' }} />
                      <div className="h-8 rounded" style={{ background: '#2a2a2a' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-white text-lg mb-2">No products found</p>
                <p className="text-gray-luxury text-sm mb-6">Try adjusting your filters</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-4 py-2 text-sm border border-obsidian-border text-white/70 rounded-xl disabled:opacity-40 hover:border-green transition-colors">
                  Prev
                </button>
                {[...Array(Math.min(totalPages, 7))].map((_, i) => (
                  <button key={i} onClick={() => setPage(i + 1)}
                    className={`w-9 h-9 text-sm rounded-xl transition-colors ${
                      page === i + 1 ? 'bg-green text-obsidian font-bold' : 'border border-obsidian-border text-white/70 hover:border-green'
                    }`}>
                    {i + 1}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="px-4 py-2 text-sm border border-obsidian-border text-white/70 rounded-xl disabled:opacity-40 hover:border-green transition-colors">
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/70" onClick={() => setFilterOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[85vw] max-w-sm overflow-y-auto p-6" style={S.drawer}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-white text-lg">Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="p-2 text-gray-luxury hover:text-white rounded-lg">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <FilterPanel onClose={() => setFilterOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="bg-obsidian min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-green border-t-transparent rounded-full animate-spin" /></div>}>
      <ShopContent />
    </Suspense>
  )
}
