import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-ink-950 text-ink-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-cream flex items-center justify-center">
                <span className="text-ink-950 font-display font-bold text-sm">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-widest text-cream uppercase">Arca</span>
            </div>
            <p className="font-body text-sm leading-relaxed text-ink-400 max-w-xs">
              Thoughtfully sourced objects for considered living. Each piece selected for longevity, craft, and honest materials.
            </p>
            <div className="flex gap-4 mt-6">
              {['IG', 'PI', 'TW'].map(s => (
                <button key={s} className="w-9 h-9 border border-ink-700 text-ink-500 hover:border-cream hover:text-cream transition-colors duration-200 flex items-center justify-center font-mono text-xs">
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="font-display text-cream text-sm tracking-widest uppercase mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {['All Products', 'Ceramics', 'Textiles', 'Lighting', 'Furniture', 'Objects'].map(item => (
                <li key={item}>
                  <Link to="/shop" className="font-body text-sm text-ink-500 hover:text-cream transition-colors duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display text-cream text-sm tracking-widest uppercase mb-4">Info</h4>
            <ul className="space-y-2.5">
              {['About Us', 'Sustainability', 'Care Guides', 'Makers'].map(item => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-ink-500 hover:text-cream transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-cream text-sm tracking-widest uppercase mb-4">Stay in touch</h4>
            <p className="font-body text-sm text-ink-500 mb-4 leading-relaxed">
              New arrivals, studio visits, and quiet dispatches.
            </p>
            <form onSubmit={e => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-ink-900 border border-ink-700 text-ink-200 placeholder-ink-600 px-3 py-2.5 text-sm font-body focus:outline-none focus:border-ink-400 transition-colors"
              />
              <button type="submit" className="bg-cream text-ink-950 font-display font-semibold text-sm px-4 py-2.5 hover:bg-ember-400 hover:text-white transition-colors duration-200 whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-ink-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-600">© {new Date().getFullYear()} Arca. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(item => (
              <a key={item} href="#" className="font-mono text-xs text-ink-600 hover:text-ink-400 transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
