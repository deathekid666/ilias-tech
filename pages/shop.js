// pages/shop.js
import { useState, useMemo, useEffect } from 'react'
import { useRouter } from 'next/router'
import Layout from '../components/layout/Layout'
import ProductCard from '../components/product/ProductCard'
import { products, categories } from '../data/products'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'discount', label: 'Biggest Discount' },
]

export default function ShopPage() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState([0, 2500])
  const [showFilters, setShowFilters] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(false)
  const [onSaleOnly, setOnSaleOnly] = useState(false)

  // Sync URL params
  useEffect(() => {
    const { category, search, filter } = router.query
    if (category) setSelectedCategory(category)
    if (search) setSearchQuery(search)
    if (filter === 'new') setSortBy('newest')
  }, [router.query])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory)
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    }

    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // In stock
    if (inStockOnly) result = result.filter(p => p.stock > 0)

    // On sale
    if (onSaleOnly) result = result.filter(p => p.discount > 0)

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0))
        break
      case 'discount':
        result.sort((a, b) => b.discount - a.discount)
        break
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    }

    return result
  }, [selectedCategory, sortBy, searchQuery, priceRange, inStockOnly, onSaleOnly])

  const resetFilters = () => {
    setSelectedCategory('all')
    setSortBy('featured')
    setSearchQuery('')
    setPriceRange([0, 2500])
    setInStockOnly(false)
    setOnSaleOnly(false)
    router.push('/shop', undefined, { shallow: true })
  }

  return (
    <Layout title="Shop All Products" description="Browse our full catalog of computers, gaming gear, electronics, Arduino, Raspberry Pi, and more.">
      {/* Page header */}
      <div className="bg-dark-800 border-b border-white/5 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-white mb-2">
            Shop <span className="text-gradient">All Products</span>
          </h1>
          <p className="text-slate-400">
            {filteredProducts.length} products found
            {selectedCategory !== 'all' && ` in ${categories.find(c => c.id === selectedCategory)?.name}`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">

          {/* Sidebar Filters — Desktop */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Search */}
              <div className="card-dark p-5">
                <h3 className="text-white font-semibold font-display mb-3">Search</h3>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="input-dark text-sm"
                />
              </div>

              {/* Categories */}
              <div className="card-dark p-5">
                <h3 className="text-white font-semibold font-display mb-3">Category</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all ${
                      selectedCategory === 'all'
                        ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    All Products ({products.length})
                  </button>
                  {categories.map(cat => {
                    const count = products.filter(p => p.category === cat.id).length
                    return (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all flex items-center justify-between ${
                          selectedCategory === cat.id
                            ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span>{cat.icon} {cat.name}</span>
                        <span className="text-xs opacity-60">{count}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Price Range */}
              <div className="card-dark p-5">
                <h3 className="text-white font-semibold font-display mb-3">
                  Price Range
                </h3>
                <div className="flex justify-between text-sm text-slate-400 mb-3">
                  <span>${priceRange[0]}</span>
                  <span>${priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2500"
                  step="50"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-brand-500"
                />
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {[100, 500, 1000, 2500].map(price => (
                    <button
                      key={price}
                      onClick={() => setPriceRange([0, price])}
                      className="text-xs px-2 py-1 rounded-lg bg-dark-600 text-slate-400 hover:text-white hover:bg-dark-500 transition-all"
                    >
                      ≤${price}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="card-dark p-5 space-y-3">
                <h3 className="text-white font-semibold font-display mb-3">Filters</h3>
                {[
                  { label: 'In Stock Only', value: inStockOnly, set: setInStockOnly },
                  { label: 'On Sale Only', value: onSaleOnly, set: setOnSaleOnly },
                ].map(({ label, value, set }) => (
                  <label key={label} className="flex items-center gap-3 cursor-pointer">
                    <div
                      onClick={() => set(!value)}
                      className={`w-10 h-5 rounded-full transition-all relative ${value ? 'bg-brand-500' : 'bg-dark-500'}`}
                    >
                      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="text-sm text-slate-400">{label}</span>
                  </label>
                ))}
              </div>

              <button onClick={resetFilters} className="w-full btn-outline text-sm">
                Reset Filters
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden btn-outline text-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>

              {/* Sort */}
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-slate-500 text-sm">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input-dark text-sm py-2 w-auto"
                >
                  {sortOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mobile filters */}
            {showFilters && (
              <div className="lg:hidden mb-6 p-5 rounded-2xl bg-dark-800 border border-white/10 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="input-dark text-sm col-span-2"
                  />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input-dark text-sm"
                  >
                    <option value="all">All Categories</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                  <button onClick={resetFilters} className="btn-outline text-sm">Reset</button>
                </div>
              </div>
            )}

            {/* Active filters */}
            {(selectedCategory !== 'all' || searchQuery || onSaleOnly || inStockOnly) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedCategory !== 'all' && (
                  <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30 cursor-pointer" onClick={() => setSelectedCategory('all')}>
                    {categories.find(c => c.id === selectedCategory)?.name} ✕
                  </span>
                )}
                {searchQuery && (
                  <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30 cursor-pointer" onClick={() => setSearchQuery('')}>
                    "{searchQuery}" ✕
                  </span>
                )}
                {onSaleOnly && (
                  <span className="badge bg-orange-500/20 text-orange-400 border border-orange-500/30 cursor-pointer" onClick={() => setOnSaleOnly(false)}>
                    On Sale ✕
                  </span>
                )}
                {inStockOnly && (
                  <span className="badge bg-green-500/20 text-green-400 border border-green-500/30 cursor-pointer" onClick={() => setInStockOnly(false)}>
                    In Stock ✕
                  </span>
                )}
              </div>
            )}

            {/* Products grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-6xl mb-4">🔍</p>
                <h3 className="text-xl font-bold font-display text-white mb-2">No products found</h3>
                <p className="text-slate-400 mb-6">Try adjusting your filters or search query.</p>
                <button onClick={resetFilters} className="btn-primary">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}
