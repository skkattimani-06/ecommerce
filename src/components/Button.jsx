import React from 'react'

export default function Button({ children, variant = 'primary', size = 'md', className = '', disabled = false, onClick, type = 'button' }) {
  const base = 'inline-flex items-center justify-center gap-2 font-display font-semibold tracking-wide transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100'

  const variants = {
    primary: 'bg-ink-950 text-cream hover:bg-ember-500',
    secondary: 'border-2 border-ink-950 text-ink-950 hover:bg-ink-950 hover:text-cream',
    ghost: 'text-ink-700 hover:text-ink-950 hover:bg-ink-100',
    danger: 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200',
    ember: 'bg-ember-500 text-white hover:bg-ember-600',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
    xl: 'px-10 py-5 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  )
}
