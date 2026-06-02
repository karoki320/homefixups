'use client'

import { Suspense, useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { FiFilter, FiX, FiChevronDown, FiSearch, FiSliders } from 'react-icons/fi'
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
  label:  'block text-xs font-semibold uppercase tracking-wider mb-2 text-gray-luxury',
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
  const hasFilters = !!(category || search || minPrice || maxPrice || inStock || onSale || isNew)
  const activeFilterCount = [category, search, minPrice, maxPrice, inStock, onSale, isNew].filter(Boolean).length

  const FilterPanel = ({ onClose }: { onClose?: () => void }) => (
    <div className="space-y-5">
      {/* Search */}
      <div>
        <label className={S.label}>Search</label>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury" />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1) }}
            placeholder="Search products..." className="input w-full pl-9" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label className={S.label}>Category</label>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer py-1">
            <input type="radio" checked={category === ''} onChange={() => { setCategory(''); setPage(1) }} className="accent-green w-4 h-4" />
            <span className="text-sm text-white/80">All Categories</span>
          </label>
          {categories.map(cat => (
            <label key={cat.id} className="flex items-center gap-3 cursor-pointer py-1">
              <input type="radio" checked={category === cat.slug} onChange={() => { setCategory(cat.slug); setPage(1) }} className="accent-green w-4 h-4" />
              <span className="text-sm text-white/80">{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className={S.label}>Price Range (KSh)</label>
        <div className="flex gap-2">
          <input type="number" placeholder="Min" value={minPrice}
            onChange={e => { setMinPrice(e.target.value); setPage(1) }}
            className="input flex-1 py-2.5" />
          <input type="number" placeholder="Max" value={maxPrice}
            onChange={e => { setMaxPrice(e.target.value); setPage(1) }}
            className="input flex-1 py-2.5" />
        </div>
      </div>

      {/* Toggles */}
      <div>
        <label className={S.label}>Filter By</label>
        <div className="space-y-1">
          {[
            { label: 'In Stock Only', state: inStock, set: setInStock },
            { label: 'On Sale',       state: onSale,  set: setOnSale },
            { label: 'New Arrivals',  state: isNew,   set: setIsNew },
          ].map(({ label, state, set }) => (
            <label key={label} className="flex items-center gap-3 cursor-pointer py-2">
              <input type="checkbox" checked={state}
                onChange={e => { set(e.target.checked); setPage(1) }}
                className="accent-green w-4 h-4 flex-shrink-0" />
              <span className="text-sm text-white/80">{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {hasFilters && (
          <button onClick={() => { clearFilters(); onClose?.() }}
            className="flex-1 flex items-center justify-center gap-1.5 text-sm text-red-400 border border-red-400/30 rounded-xl py-3 hover:bg-red-500/10 transition-colors">
            <FiX className="w-4 h-4" /> Clear all
          </button>
        )}
        {onClose && (
          <button onClick={onClose} className="flex-1 btn-primary py-3">
            Show {total} results
          </button>
        )}
      </div>
    </div>
  )

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Bottom-sheet filter drawer — mobile */}
      {filterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setFilterOpen(false)} />
          {/* Sheet slides up from bottom */}
          <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl overflow-y-auto"
            style={{ background: '#111', maxHeight: '85dvh', paddingBottom: 'env(safe-area-inset-bottom, 16px)' }}>
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: '#2a2a2a' }}>
              <h3 className="font-semibold text-white text-base">Filters</h3>
              <button onClick={() => setFilterOpen(false)} className="p-2 text-gray-luxury hover:text-white">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5">
              <FilterPanel onClose={() => setFilterOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
        {/* Header */}
        <div className="mb-5 md:mb-8">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-1">Browse</p>
          <h1 className="font-display text-2xl md:text-4xl font-bold text-white">All Products</h1>
          <p className="text-gray-luxury text-xs md:text-sm mt-1">{total} products found</p>
        </div>

        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar — desktop only */}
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
            <div className="flex items-center gap-2 mb-5">
              {/* Mobile filter button */}
              <button
                onClick={() => setFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 text-sm font-medium border rounded-xl px-4 py-2.5 transition-colors flex-shrink-0"
                style={{ borderColor: hasFilters ? '#00c896' : '#2a2a2a', color: hasFilters ? '#00c896' : 'rgba(255,255,255,0.7)' }}
              >
                <FiSliders className="w-4 h-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-green text-obsidian text-xs font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Sort — takes remaining space */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-xs text-gray-luxury hidden sm:block flex-shrink-0">Sort by</span>
                <div className="relative">
                  <select value={sort} onChange={e => { setSort(e.target.value); setPage(1) }}
                    className="input py-2.5 pr-8 appearance-none cursor-pointer text-sm">
                    {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <FiChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-luxury pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {hasFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {category && (
                  <span className="flex items-center gap-1 text-xs bg-green/10 text-green border border-green/30 rounded-full px-3 py-1">
                    {categories.find(c => c.slug === category)?.name ?? category}
                    <button onClick={() => setCategory('')} className="ml-1 hover:text-white"><FiX className="w-3 h-3" /></button>
                  </span>
                )}
                {search && (
                  <span className="flex items-center gap-1 text-xs bg-green/10 text-green border border-green/30 rounded-full px-3 py-1">
                    "{search}"
                    <button onClick={() => setSearch('')} className="ml-1 hover:text-white"><FiX className="w-3 h-3" /></button>
                  </span>
                )}
                {inStock && (
                  <span className="flex items-center gap-1 text-xs bg-green/10 text-green border border-green/30 rounded-full px-3 py-1">
                    In Stock <button onClick={() => setInStock(false)}><FiX className="w-3 h-3" /></button>
                  </span>
                )}
                {onSale && (
                  <span className="flex items-center gap-1 text-xs bg-green/10 text-green border border-green/30 rounded-full px-3 py-1">
                    On Sale <button onClick={() => setOnSale(false)}><FiX className="w-3 h-3" /></button>
                  </span>
                )}
                {isNew && (
                  <span className="flex items-center gap-1 text-xs bg-green/10 text-green border border-green/30 rounded-full px-3 py-1">
                    New Arrivals <button onClick={() => setIsNew(false)}><FiX className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}

            {/* Product grid */}
            {loading ? (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="rounded-2xl overflow-hidden animate-pulse" style={S.card}>
                    <div className="aspect-square sm:aspect-[4/3]" style={{ background: '#2a2a2a' }} />
                    <div className="p-3 sm:p-4 space-y-2.5">
                      <div className="h-2.5 rounded w-1/3" style={{ background: '#2a2a2a' }} />
                      <div className="h-4 rounded w-3/4" style={{ background: '#2a2a2a' }} />
                      <div className="h-8 rounded" style={{ background: '#2a2a2a' }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16 md:py-24">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <FiSearch className="w-7 h-7 text-gray-luxury" />
                </div>
                <p className="text-white text-lg font-semibold mb-2">No products found</p>
                <p className="text-gray-luxury text-sm mb-6">Try adjusting your filters or search term</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 md:gap-5">
                {products.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8 md:mt-12 flex-wrap">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-4 py-2.5 text-sm border border-obsidian-border text-white/70 rounded-xl disabled:opacity-40 hover:border-green transition-colors">
                  ← Prev
                </button>
                {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                  const p = i + 1
                  return (
                    <button key={p} onClick={() => setPage(p)}
                      className={`w-10 h-10 text-sm rounded-xl border transition-colors ${
                        page === p
                          ? 'bg-green text-obsidian border-green font-bold'
                          : 'border-obsidian-border text-white/70 hover:border-green'
                      }`}>
                      {p}
                    </button>
                  )
                })}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="px-4 py-2.5 text-sm border border-obsidian-border text-white/70 rounded-xl disabled:opacity-40 hover:border-green transition-colors">
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="bg-obsidian min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-green border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ShopContent />
    </Suspense>
  )
}
