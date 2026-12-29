import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  Heart,
  Leaf,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react'
import { categories } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Shop' },
  { to: '/category/fruits', label: 'Categories' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { cartCount, wishlist, searchQuery, setSearchQuery, setActiveCategory, setCartOpen } = useShop()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)

  const handleSearch = (value) => {
    setSearchQuery(value)
    if (value.trim()) setActiveCategory('all')
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden border-b border-brand-100 bg-brand-900 text-brand-50 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">
          <span className="flex items-center gap-2">
            <Leaf className="h-3.5 w-3.5" />
            Farm-fresh groceries delivered to your doorstep every day
          </span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5" /> +1 (800) 555-0199
            </span>
            <span>Free delivery on orders over $40</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3.5">
        <button
          type="button"
          className="rounded-lg p-2 text-ink md:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-brand-800">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Leaf className="h-5 w-5" />
          </span>
          Quick<span className="text-brand-500">Grocery</span>
        </Link>

        <div className="relative ml-auto hidden max-w-md flex-1 md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => handleSearch(event.target.value)}
            placeholder="Search fresh products..."
            className="w-full rounded-full border border-brand-100 bg-cream py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2 md:ml-0">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((open) => !open)}
            className="rounded-full p-2.5 text-ink transition hover:bg-brand-50 md:hidden"
            aria-label="Search products"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-full p-2.5 text-ink transition hover:bg-brand-50"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <Link
            to="/wishlist"
            className="relative hidden rounded-full p-2.5 text-ink transition hover:bg-brand-50 sm:inline-flex"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {wishlist.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link
            to="/checkout"
            className="hidden items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:inline-flex"
          >
            <User className="h-4 w-4" />
            Checkout
          </Link>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-t border-brand-100 px-4 py-3 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(event) => handleSearch(event.target.value)}
              placeholder="Search fresh products..."
              className="w-full rounded-full border border-brand-100 bg-cream py-2.5 pl-10 pr-4 text-sm outline-none focus:border-brand-500"
            />
          </div>
        </div>
      )}

      <nav className="hidden border-t border-brand-100 bg-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `border-b-2 py-3 text-sm font-semibold transition ${
                    isActive
                      ? 'border-brand-600 text-brand-700'
                      : 'border-transparent text-slate-600 hover:text-brand-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-brand-800">
            {categories.slice(1, 5).map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="rounded-full px-2.5 py-1 transition hover:bg-brand-50"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <nav className="border-t border-brand-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700"
            >
              Wishlist
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
