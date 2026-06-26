import React from 'react'
import { categories } from '../data/products'

export default function CategoryFilter({ selected, onSelect }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all duration-200 border ${
            selected === cat
              ? 'bg-ink-950 text-cream border-ink-950'
              : 'bg-transparent text-ink-600 border-ink-300 hover:border-ink-950 hover:text-ink-950'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
