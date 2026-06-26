import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const StarIcon = ({ filled }) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function ProductCard({ product }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)
  const inCart = items.some(i => i.id === product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!product.inStock) return
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < Math.floor(rating) ? 'text-amber-500' : 'text-ink-300'}>
        <StarIcon filled={i < Math.floor(rating)} />
      </span>
    ))
  }

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="card-hover bg-white overflow-hidden border border-ink-100">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-ink-50">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Badge */}
          {product.badge && (
            <div className={`absolute top-3 left-3 tag text-white text-xs ${
              product.badge === 'Sale' ? 'bg-ember-500' :
              product.badge === 'New' ? 'bg-sage' :
              'bg-ink-950'
            }`}>
              {product.badge}
            </div>
          )}
          {/* Out of Stock overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-cream/70 flex items-center justify-center">
              <span className="tag bg-ink-300 text-ink-700">Sold Out</span>
            </div>
          )}
          {/* Quick Add overlay on hover (desktop) */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || added}
              className={`w-full py-3 font-display font-semibold text-sm tracking-wide transition-all duration-200 ${
                added
                  ? 'bg-sage text-white'
                  : !product.inStock
                  ? 'bg-ink-300 text-ink-500 cursor-not-allowed'
                  : 'bg-ink-950 text-cream hover:bg-ember-500'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                {added ? (
                  <><CheckIcon /> Added</>
                ) : !product.inStock ? (
                  'Out of Stock'
                ) : (
                  'Add to Cart'
                )}
              </span>
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <p className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-0.5">{product.category}</p>
              <h3 className="font-display font-semibold text-ink-950 text-base leading-tight line-clamp-1 group-hover:text-ember-500 transition-colors duration-200">
                {product.title}
              </h3>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">{renderStars(product.rating)}</div>
            <span className="font-mono text-xs text-ink-500">{product.rating}</span>
            <span className="font-mono text-xs text-ink-400">({product.reviews})</span>
          </div>

          {/* Price + Mobile CTA */}
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-display font-bold text-lg text-ink-950">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="font-body text-sm text-ink-400 line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || added}
              className={`md:hidden px-3 py-1.5 text-xs font-display font-semibold tracking-wide transition-all duration-200 ${
                added
                  ? 'bg-sage text-white'
                  : !product.inStock
                  ? 'bg-ink-200 text-ink-400 cursor-not-allowed'
                  : 'bg-ink-950 text-cream hover:bg-ember-500'
              }`}
            >
              {added ? '✓' : inCart ? 'In Cart' : '+ Add'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  )
}
