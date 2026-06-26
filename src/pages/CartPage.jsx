import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'

const ArrowRightIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
)

const LockIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

export default function CartPage() {
  const { items, totalPrice, clearCart } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  const shipping = totalPrice > 150 ? 0 : 12
  const discount = promoApplied ? totalPrice * 0.1 : 0
  const finalTotal = totalPrice - discount + shipping

  const handlePromo = (e) => {
    e.preventDefault()
    if (promoCode.toLowerCase() === 'arca10') {
      setPromoApplied(true)
    }
  }

  const handleCheckout = () => {
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center page-enter">
        <div className="w-16 h-16 bg-sage flex items-center justify-center mb-6">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <h2 className="font-display text-3xl font-bold text-ink-950 mb-3">Order Placed!</h2>
        <p className="font-body text-ink-600 mb-2">Thank you for your order. You'll receive a confirmation email shortly.</p>
        <p className="font-mono text-xs text-ink-400 mb-8">Order #ARC-{Math.floor(Math.random() * 90000) + 10000}</p>
        <Link to="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center page-enter">
        <div className="w-20 h-20 bg-ink-100 flex items-center justify-center mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#a39477" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
          </svg>
        </div>
        <h2 className="font-display text-2xl font-bold text-ink-950 mb-2">Your cart is empty</h2>
        <p className="font-body text-ink-500 mb-8 max-w-xs">Looks like you haven't added anything yet. Start exploring our collection.</p>
        <Link to="/shop" className="btn-primary flex items-center gap-2 group">
          Shop now
          <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowRightIcon /></span>
        </Link>
      </div>
    )
  }

  return (
    <div className="page-enter min-h-screen">
      {/* Header */}
      <div className="bg-ink-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-1">Your selection</p>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-cream tracking-tight">
            Cart <span className="font-mono text-ink-500 text-lg ml-2">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-ink-100 p-4 sm:p-6">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-ink-100">
                <h2 className="font-display font-semibold text-ink-950">Items</h2>
                <button
                  onClick={clearCart}
                  className="font-mono text-xs text-ink-400 hover:text-red-500 transition-colors duration-200 underline"
                >
                  Clear all
                </button>
              </div>
              <div>
                {items.map(item => <CartItem key={item.id} item={item} />)}
              </div>
            </div>

            <div className="mt-4">
              <Link to="/shop" className="inline-flex items-center gap-2 font-body text-sm text-ink-600 hover:text-ink-950 transition-colors duration-200 group">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
                </svg>
                Continue shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-ink-100 p-6 sticky top-24">
              <h2 className="font-display font-semibold text-ink-950 mb-5 pb-4 border-b border-ink-100">Order Summary</h2>

              {/* Line items */}
              <div className="space-y-3 mb-5">
                {items.map(item => (
                  <div key={item.id} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="flex-shrink-0 w-5 h-5 bg-ink-100 text-ink-700 rounded-full font-mono text-xs flex items-center justify-center">
                        {item.quantity}
                      </span>
                      <span className="font-body text-sm text-ink-700 truncate">{item.title}</span>
                    </div>
                    <span className="font-mono text-sm font-medium text-ink-950 flex-shrink-0">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <form onSubmit={handlePromo} className="flex gap-2 mb-5 pb-5 border-b border-ink-100">
                <input
                  type="text"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value)}
                  placeholder="Promo code (try ARCA10)"
                  disabled={promoApplied}
                  className="flex-1 bg-cream border border-ink-200 text-ink-900 placeholder-ink-400 px-3 py-2 text-sm font-mono focus:outline-none focus:border-ink-950 transition-colors disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={promoApplied || !promoCode}
                  className="btn-secondary py-2 px-3 text-xs disabled:opacity-40"
                >
                  {promoApplied ? '✓' : 'Apply'}
                </button>
              </form>

              {/* Totals */}
              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between font-body text-ink-700">
                  <span>Subtotal</span>
                  <span className="font-mono">${totalPrice.toFixed(2)}</span>
                </div>
                {promoApplied && (
                  <div className="flex justify-between font-body text-sage">
                    <span>Discount (10%)</span>
                    <span className="font-mono">−${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-body text-ink-700">
                  <span>Shipping</span>
                  <span className="font-mono">{shipping === 0 ? <span className="text-sage">Free</span> : `$${shipping.toFixed(2)}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="font-mono text-xs text-ink-400">Add ${(150 - totalPrice).toFixed(2)} more for free shipping</p>
                )}
              </div>

              <div className="border-t-2 border-ink-950 pt-4 flex justify-between items-baseline mb-6">
                <span className="font-display font-bold text-ink-950">Total</span>
                <span className="font-display font-bold text-2xl text-ink-950">${finalTotal.toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full btn-primary py-4 text-base justify-center flex items-center gap-2 group"
              >
                <LockIcon />
                Proceed to Checkout
                <span className="transition-transform duration-200 group-hover:translate-x-1"><ArrowRightIcon /></span>
              </button>

              <div className="mt-4 flex items-center justify-center gap-4">
                {['Visa', 'MC', 'Amex', 'PayPal'].map(p => (
                  <span key={p} className="font-mono text-xs text-ink-400 border border-ink-200 px-2 py-1">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
