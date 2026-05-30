import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { FiFilter, FiGrid, FiList, FiX, FiSearch } from 'react-icons/fi'
import { products, categories } from '../data/products'
import ProductCard from '../components/product/ProductCard'

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Highest Rated', value: 'rating' },
  { label: 'Newest First', value: 'new' },
]

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [showFilter, setShowFilter] = useState(false)
  const [sortBy, setSortBy] = useState('featured')
  const [priceRange, setPriceRange] = useState([0, 100000])
  const [viewMode, setViewMode] = useState('grid')

  const categoryFilter = searchParams.get('category') || ''
  const searchFilter = searchParams.get('search') || ''
  const isNewFilter = searchParams.get('new') === 'true'

  const filtered = useMemo(() => {
    let list = [...products]
    if (categoryFilter) list = list.filter(p => p.category === categoryFilter)
    if (isNewFilter) list = list.filter(p => p.new)
    if (searchFilter) list = list.filter(p =>
      p.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      p.description.toLowerCase().includes(searchFilter.toLowerCase()) ||
      p.tags.some(t => t.includes(searchFilter.toLowerCase()))
    )
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    switch (sortBy) {
      case 'price_asc': return list.sort((a, b) => a.price - b.price)
      case 'price_desc': return list.sort((a, b) => b.price - a.price)
      case 'rating': return list.sort((a, b) => b.rating - a.rating)
      case 'new': return list.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
      default: return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }
  }, [categoryFilter, searchFilter, isNewFilter, priceRange, sortBy])

  const setCategory = (cat) => {
    const p = new URLSearchParams(searchParams)
    if (cat) p.set('category', cat); else p.delete('category')
    setSearchParams(p)
  }

  const clearFilters = () => {
    setSearchParams({})
    setPriceRange([0, 100000])
  }

  const activeFilterCount = [categoryFilter, searchFilter, isNewFilter].filter(Boolean).length

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="font-display text-3xl font-bold text-brand-navy">
            {categoryFilter ? categories.find(c => c.id === categoryFilter)?.name : 'All Products'}
          </h1>
          <p className="text-gray-500 mt-1">{filtered.length} products found</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8">
          {/* Sidebar filter - desktop */}
          <aside className={`w-64 flex-shrink-0 hidden lg:block`}>
            <div className="card p-5 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-brand-navy">Filters</h3>
                {activeFilterCount > 0 && (
                  <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1">
                    <FiX className="w-3 h-3" /> Clear all
                  </button>
                )}
              </div>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Category</h4>
                <button
                  onClick={() => setCategory('')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors mb-1 ${!categoryFilter ? 'bg-brand-green text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  All Categories
                </button>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors mb-1 ${categoryFilter === cat.id ? 'bg-brand-green text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Price range */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Price Range</h4>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-500">KSh {priceRange[0].toLocaleString()}</span>
                  <span className="text-xs text-gray-400">–</span>
                  <span className="text-xs text-gray-500">KSh {priceRange[1].toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={1000}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([0, +e.target.value])}
                  className="w-full accent-brand-green"
                />
              </div>

              {/* New only */}
              <div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isNewFilter}
                    onChange={() => {
                      const p = new URLSearchParams(searchParams)
                      isNewFilter ? p.delete('new') : p.set('new', 'true')
                      setSearchParams(p)
                    }}
                    className="accent-brand-green w-4 h-4"
                  />
                  <span className="text-sm text-gray-700">New Arrivals Only</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilter(!showFilter)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <FiFilter className="w-4 h-4" /> Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                </button>
                {searchFilter && (
                  <span className="badge bg-brand-green/10 text-brand-green">
                    Search: "{searchFilter}"
                    <button onClick={() => { const p = new URLSearchParams(searchParams); p.delete('search'); setSearchParams(p) }} className="ml-1"><FiX className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 ml-auto">
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-brand-green"
                >
                  {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <div className="flex border border-gray-200 rounded-lg overflow-hidden">
                  <button onClick={() => setViewMode('grid')} className={`p-2 ${viewMode === 'grid' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                    <FiGrid className="w-4 h-4" />
                  </button>
                  <button onClick={() => setViewMode('list')} className={`p-2 ${viewMode === 'list' ? 'bg-brand-navy text-white' : 'text-gray-500 hover:bg-gray-50'}`}>
                    <FiList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Grid */}
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <FiSearch className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-400 text-sm mb-4">Try adjusting your filters</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className={viewMode === 'grid'
                ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                : 'space-y-4'
              }>
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
