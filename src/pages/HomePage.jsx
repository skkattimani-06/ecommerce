import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

export default function HomePage() {
  const featured = products.filter(p => p.badge === 'Bestseller').slice(0, 3)
  const newArrivals = products.filter(p => p.badge === 'New').slice(0, 4)

  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-ink-950">
        {/* Background texture */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, #FF6B35 0%, transparent 50%), radial-gradient(circle at 80% 20%, #4A7B5E 0%, transparent 50%)`,
          }}
        />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FAF8F5' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-px bg-ember-500" />
              <span className="font-mono text-xs text-ink-400 tracking-widest uppercase">New Collection 2024</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-cream leading-[0.9] tracking-tight mb-8 text-balance">
              Objects<br />
              <span className="text-ember-400">worth</span><br />
              keeping
            </h1>
            <p className="font-body text-lg text-ink-400 max-w-md leading-relaxed mb-10">
              Ceramics, textiles, and objects made to last. Sourced directly from independent makers who still give a damn about craft.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary flex items-center gap-2 group">
                Explore the shop
                <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
              </Link>
              <Link to="/shop?category=New" className="border border-ink-600 text-ink-300 font-display font-semibold px-6 py-3 tracking-wide transition-all duration-200 hover:border-cream hover:text-cream">
                New arrivals
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-xs text-ink-600 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-ink-600 to-transparent" />
        </div>
      </section>

      {/* Category Pills */}
      <section className="bg-ink-900 py-5 border-b border-ink-800 overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-6 whitespace-nowrap">
            <span className="font-mono text-xs text-ink-500 tracking-widest uppercase">Browse by:</span>
            {['Ceramics', 'Textiles', 'Lighting', 'Furniture', 'Objects'].map(cat => (
              <Link
                key={cat}
                to={`/shop?category=${cat}`}
                className="font-display text-sm text-ink-300 hover:text-cream transition-colors duration-200 border-b border-transparent hover:border-ember-500 pb-0.5"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Bestsellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs text-ink-400 tracking-widest uppercase mb-2">Most loved</p>
            <h2 className="section-title">Bestsellers</h2>
          </div>
          <Link to="/shop" className="hidden sm:flex items-center gap-2 font-body text-sm text-ink-600 hover:text-ink-950 transition-colors duration-200 group">
            View all
            <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Editorial Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-sage relative overflow-hidden p-10 md:p-16">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: `radial-gradient(circle at 70% 50%, #FAF8F5 0%, transparent 60%)` }}
          />
          <div className="relative max-w-lg">
            <p className="font-mono text-xs text-green-200 tracking-widest uppercase mb-3">Our philosophy</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white leading-tight mb-4">
              Less, but better.
            </h2>
            <p className="font-body text-green-100 leading-relaxed mb-6">
              Every piece in our shop is made to last decades, not seasons. We work directly with small studios and independent makers to bring you objects that improve with age.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 font-display font-semibold text-sm text-white border-b border-white/50 hover:border-white pb-0.5 transition-colors duration-200 group">
              Our story
              <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-mono text-xs text-ink-400 tracking-widest uppercase mb-2">Just landed</p>
            <h2 className="section-title">New Arrivals</h2>
          </div>
          <Link to="/shop?badge=New" className="hidden sm:flex items-center gap-2 font-body text-sm text-ink-600 hover:text-ink-950 transition-colors duration-200 group">
            See all new
            <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowIcon /></span>
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="sm:hidden mt-8 text-center">
          <Link to="/shop" className="btn-secondary">View all products</Link>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-ink-100 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: '🚚', title: 'Free Shipping', sub: 'On orders over $150' },
              { icon: '↩', title: 'Easy Returns', sub: '30-day return policy' },
              { icon: '🔒', title: 'Secure Checkout', sub: 'Encrypted payments' },
              { icon: '✦', title: 'Handpicked', sub: 'Curated with care' },
            ].map(b => (
              <div key={b.title} className="flex flex-col items-center text-center gap-2">
                <span className="text-2xl">{b.icon}</span>
                <h4 className="font-display font-semibold text-ink-950 text-sm">{b.title}</h4>
                <p className="font-body text-xs text-ink-500">{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
