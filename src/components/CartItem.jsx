import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
  </svg>
)

export default function CartItem({ item }) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <div className="flex gap-4 py-5 border-b border-ink-100 last:border-0 animate-fade-in">
      {/* Image */}
      <Link to={`/product/${item.id}`} className="flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 overflow-hidden bg-ink-50 border border-ink-100">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
      </Link>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start gap-2">
          <div>
            <p className="font-mono text-xs text-ink-400 uppercase tracking-widest mb-0.5">{item.category}</p>
            <Link to={`/product/${item.id}`} className="font-display font-semibold text-ink-950 hover:text-ember-500 transition-colors leading-tight line-clamp-1">
              {item.title}
            </Link>
          </div>
          <button
            onClick={() => removeItem(item.id)}
            className="flex-shrink-0 p-1.5 text-ink-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 rounded-sm"
            aria-label="Remove item"
          >
            <TrashIcon />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3 gap-4">
          {/* Quantity */}
          <div className="flex items-center border border-ink-200">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 font-body text-lg leading-none"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-10 text-center font-mono text-sm font-medium text-ink-950">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 font-body text-lg leading-none"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-display font-bold text-ink-950">${(item.price * item.quantity).toFixed(2)}</p>
            {item.quantity > 1 && (
              <p className="font-mono text-xs text-ink-400">${item.price.toFixed(2)} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
