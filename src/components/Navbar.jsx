import React, { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
)

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
)

const MenuIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
  </svg>
)

const CloseIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)

export default function Navbar({ onSearch }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const searchRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchValue.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchValue.trim())}`)
      onSearch?.(searchValue.trim())
      setSearchOpen(false)
      setSearchValue('')
    }
  }

  const navLinks = [
    { label: 'Shop', to: '/shop' },
    { label: 'About', to: '/about' },
  ]

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 backdrop-blur-sm shadow-sm' : 'bg-cream'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-ink-950 flex items-center justify-center">
                <span className="text-cream font-display font-bold text-sm">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-widest text-ink-950 uppercase">Arca</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-body text-sm tracking-wide transition-colors duration-200 ${
                    location.pathname === link.to
                      ? 'text-ink-950 font-medium border-b-2 border-ember-500 pb-0.5'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 rounded-sm"
                aria-label="Search"
              >
                <SearchIcon />
              </button>

              {/* Cart */}
              <Link
                to="/cart"
                className="p-2.5 text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 rounded-sm relative"
                aria-label="Cart"
              >
                <CartIcon />
                {totalItems > 0 && (
                  <span className="absolute top-1 right-1 bg-ember-500 text-white text-xs font-mono font-bold w-4 h-4 flex items-center justify-center rounded-full leading-none">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2.5 text-ink-600 hover:text-ink-950 hover:bg-ink-100 transition-colors duration-200 rounded-sm ml-1"
                aria-label="Menu"
              >
                {mobileOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar Dropdown */}
        <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? 'max-h-20 border-b border-ink-200' : 'max-h-0'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <div className="flex-1 relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400">
                  <SearchIcon />
                </span>
                <input
                  ref={searchRef}
                  type="text"
                  value={searchValue}
                  onChange={e => setSearchValue(e.target.value)}
                  placeholder="Search for ceramics, textiles, lighting..."
                  className="w-full bg-ink-100 border-0 text-ink-900 placeholder-ink-400 pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-ink-950 font-body text-sm rounded-sm"
                />
              </div>
              <button type="submit" className="btn-primary py-2.5 text-sm">Search</button>
            </form>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-64' : 'max-h-0'} bg-cream border-b border-ink-200`}>
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-body text-base py-3 px-3 transition-colors duration-200 rounded-sm ${
                  location.pathname === link.to
                    ? 'text-ink-950 font-medium bg-ink-100'
                    : 'text-ink-600 hover:text-ink-950 hover:bg-ink-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/cart"
              className="font-body text-base py-3 px-3 text-ink-600 hover:text-ink-950 hover:bg-ink-50 transition-colors duration-200 rounded-sm flex items-center gap-2"
            >
              Cart
              {totalItems > 0 && (
                <span className="bg-ember-500 text-white text-xs font-mono font-bold px-1.5 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>

      {/* Spacer */}
      <div className="h-16 md:h-18" />
    </>
  )
}
