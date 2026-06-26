import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const StarIcon = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
)

const ArrowLeftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

export default function ProductDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('details')

  const product = products.find(p => p.id === Number(id))
  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4)
  const inCart = items.some(i => i.id === product?.id)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="font-display text-2xl font-bold text-ink-950">Product not found</h2>
        <Link to="/shop" className="btn-primary">Back to shop</Link>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const renderStars = (rating) => Array.from({ length: 5 }, (_, i) => (
    <span key={i} className={i < Math.floor(rating) ? 'text-amber-500' : 'text-ink-300'}>
      <StarIcon filled={i < Math.floor(rating)} />
    </span>
  ))

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null

  return (
    <div className="page-enter min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-500">
          <Link to="/" className="hover:text-ink-950 transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-ink-950 transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-ink-950 transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-ink-950 truncate max-w-32">{product.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-ink-50 overflow-hidden sticky top-24">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className={`absolute top-4 left-4 tag text-white text-xs ${
                  product.badge === 'Sale' ? 'bg-ember-500' :
                  product.badge === 'New' ? 'bg-sage' : 'bg-ink-950'
                }`}>
                  {product.badge}
                </div>
              )}
              {!product.inStock && (
                <div className="absolute inset-0 bg-cream/70 flex items-center justify-center">
                  <span className="tag bg-ink-300 text-ink-700 text-sm">Sold Out</span>
                </div>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-1">
              <Link
                to={`/shop?category=${product.category}`}
                className="font-mono text-xs text-ink-400 uppercase tracking-widest hover:text-ember-500 transition-colors duration-200"
              >
                {product.category}
              </Link>
            </div>

            <h1 className="font-display text-3xl md:text-4xl font-bold text-ink-950 leading-tight tracking-tight mb-4">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-0.5">{renderStars(product.rating)}</div>
              <span className="font-mono text-sm font-medium text-ink-700">{product.rating}</span>
              <span className="text-ink-300">·</span>
              <span className="font-mono text-sm text-ink-500">{product.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-3xl font-bold text-ink-950">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="font-body text-lg text-ink-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  <span className="tag bg-ember-500 text-white text-xs">−{discount}%</span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="font-body text-ink-600 leading-relaxed mb-8 text-base border-b border-ink-100 pb-8">
              {product.description}
            </p>

            {/* Quantity + Add to Cart */}
            {product.inStock ? (
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-ink-500 uppercase tracking-wider w-20">Quantity</span>
                  <div className="flex items-center border-2 border-ink-200">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 flex items-center justify-center text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 text-lg"
                    >
                      −
                    </button>
                    <span className="w-12 text-center font-mono font-medium text-ink-950">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="w-10 h-10 flex items-center justify-center text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={`flex-1 py-4 font-display font-bold text-base tracking-wide transition-all duration-200 flex items-center justify-center gap-2 active:scale-[0.98] ${
                      added
                        ? 'bg-sage text-white'
                        : 'bg-ink-950 text-cream hover:bg-ember-500'
                    }`}
                  >
                    {added ? (
                      <><CheckIcon /> Added to Cart</>
                    ) : inCart ? (
                      'Add Another'
                    ) : (
                      'Add to Cart'
                    )}
                  </button>
                  <Link
                    to="/cart"
                    className="border-2 border-ink-950 text-ink-950 font-display font-semibold px-5 py-4 tracking-wide transition-all duration-200 hover:bg-ink-950 hover:text-cream"
                  >
                    View Cart
                  </Link>
                </div>
              </div>
            ) : (
              <div className="mb-8 p-4 bg-ink-100 border border-ink-200">
                <p className="font-body text-sm text-ink-600 text-center">
                  This item is currently sold out. Check back soon or browse similar items below.
                </p>
              </div>
            )}

            {/* Tabs */}
            <div className="border-t border-ink-100">
              <div className="flex gap-0 border-b border-ink-100">
                {['details', 'shipping', 'returns'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-5 py-3 font-mono text-xs tracking-widest uppercase transition-colors duration-200 border-b-2 -mb-px ${
                      activeTab === tab
                        ? 'border-ink-950 text-ink-950'
                        : 'border-transparent text-ink-400 hover:text-ink-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="py-5">
                {activeTab === 'details' && (
                  <ul className="space-y-2.5">
                    {product.details.map((d, i) => (
                      <li key={i} className="flex items-center gap-3 font-body text-sm text-ink-700">
                        <span className="w-1.5 h-1.5 bg-ember-500 rounded-full flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                {activeTab === 'shipping' && (
                  <div className="space-y-3 font-body text-sm text-ink-600 leading-relaxed">
                    <p>Free shipping on orders over $150. Standard delivery 3–5 business days.</p>
                    <p>Express delivery available at checkout (1–2 business days).</p>
                    <p>International shipping available to most countries — rates calculated at checkout.</p>
                  </div>
                )}
                {activeTab === 'returns' && (
                  <div className="space-y-3 font-body text-sm text-ink-600 leading-relaxed">
                    <p>30-day return policy on all items in original condition.</p>
                    <p>Items must be unused, unaltered, and in their original packaging.</p>
                    <p>To start a return, email us at returns@arca.co with your order number.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="font-mono text-xs text-ink-400 tracking-widest uppercase mb-2">More from {product.category}</p>
                <h2 className="section-title">You may also like</h2>
              </div>
              <Link to={`/shop?category=${product.category}`} className="hidden sm:block font-body text-sm text-ink-600 hover:text-ink-950 transition-colors duration-200 underline">
                See all
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
