import React from 'react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <div className="page-enter min-h-screen">
      <div className="bg-ink-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs text-ink-500 tracking-widest uppercase mb-2">Our story</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream tracking-tight">About Arca</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs text-ink-400 tracking-widest uppercase mb-3">Why we exist</p>
            <h2 className="font-display text-3xl font-bold text-ink-950 mb-4">Against disposable things</h2>
            <p className="font-body text-ink-600 leading-relaxed mb-4">
              Arca started from frustration. We were tired of buying things that fell apart, looked like everyone else's things, and added nothing to our lives except clutter.
            </p>
            <p className="font-body text-ink-600 leading-relaxed">
              We started sourcing directly from small studios and independent makers — people who still hand-throw their ceramics, still weave their own textiles, still care deeply about the object they're making and who it's going to.
            </p>
          </div>
          <div className="bg-ink-100 aspect-square flex items-center justify-center">
            <span className="font-display text-8xl font-bold text-ink-200">A</span>
          </div>
        </div>

        <div className="border-l-4 border-ember-500 pl-8 py-2">
          <blockquote className="font-display text-2xl font-semibold text-ink-950 italic leading-snug">
            "We believe in objects that earn their place — things that are used, loved, and passed on."
          </blockquote>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { num: '40+', label: 'Independent makers' },
            { num: '12', label: 'Countries sourced from' },
            { num: '100%', label: 'Direct relationships' },
          ].map(s => (
            <div key={s.label} className="text-center p-8 bg-ink-50 border border-ink-100">
              <p className="font-display text-4xl font-bold text-ink-950 mb-2">{s.num}</p>
              <p className="font-body text-sm text-ink-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/shop" className="btn-primary">Explore the collection</Link>
        </div>
      </div>
    </div>
  )
}
