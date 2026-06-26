import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import { products } from '../data/products'

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
)

const SortIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/>
  </svg>
)

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [category, setCategory] = useState(searchParams.get('category') || 'All')
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const [sort, setSort] = useState('featured')
  const [priceMax, setPriceMax] = useState(500)

  useEffect(() => {
    const cat = searchParams.get('category')
    const q = searchParams.get('search')
    if (cat) setCategory(cat)
    if (q) setSearch(q)
  }, [searchParams])

  const handleCategorySelect = (cat) => {
    setCategory(cat)
    const params = new URLSearchParams(searchParams)
    if (cat === 'All') params.delete('category')
    else params.set('category', cat)
    setSearchParams(params)
  }

  const filtered = useMemo(() => {
    let result = [...products]

    if (category !== 'All') {
      result = result.filter(p => p.category === category)
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      )
    }

    result = result.filter(p => p.price <= priceMax)

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'newest': result.sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0)); break
      default: break
    }

    return result
  }, [category, search, sort, priceMax])

  return (
    <div className="page-enter min-h-screen">
      {/* Header */}
      <div className="bg-ink-950 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-2">Curated objects</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream tracking-tight">The Shop</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters Bar */}
        <div className="bg-white border border-ink-100 p-4 md:p-5 mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400"><SearchIcon /></span>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-cream border border-ink-200 text-ink-900 placeholder-ink-400 pl-9 pr-4 py-2.5 focus:outline-none focus:border-ink-950 transition-colors duration-200 font-body text-sm"
            />
          </div>

          {/* Categories + Sort */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="overflow-x-auto no-scrollbar w-full sm:w-auto">
              <CategoryFilter selected={category} onSelect={handleCategorySelect} />
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <span className="text-ink-400 hidden sm:block"><SortIcon /></span>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="bg-cream border border-ink-200 text-ink-900 px-3 py-2 text-sm font-body focus:outline-none focus:border-ink-950 transition-colors duration-200 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Price Range */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-ink-500 uppercase tracking-wider whitespace-nowrap">Max price</span>
            <input
              type="range"
              min="20"
              max="500"
              step="10"
              value={priceMax}
              onChange={e => setPriceMax(Number(e.target.value))}
              className="flex-1 accent-ink-950 h-1 cursor-pointer"
            />
            <span className="font-mono text-sm font-medium text-ink-950 w-16 text-right">${priceMax}</span>
          </div>
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between mb-6">
          <p className="font-mono text-xs text-ink-500">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            {category !== 'All' && ` in ${category}`}
            {search && ` for "${search}"`}
          </p>
          {(category !== 'All' || search) && (
            <button
              onClick={() => { setCategory('All'); setSearch(''); setSearchParams({}) }}
              className="font-mono text-xs text-ember-500 hover:text-ember-600 transition-colors duration-200 underline"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="font-display text-5xl mb-4">∅</p>
            <h3 className="font-display text-xl font-semibold text-ink-950 mb-2">No products found</h3>
            <p className="font-body text-ink-500 mb-6">Try adjusting your search or filters.</p>
            <button
              onClick={() => { setCategory('All'); setSearch(''); setPriceMax(500); setSearchParams({}) }}
              className="btn-primary"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
