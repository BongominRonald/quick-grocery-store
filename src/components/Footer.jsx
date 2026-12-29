import { Link } from 'react-router-dom'
import { Facebook, Instagram, Leaf, Mail, MapPin, Phone, Twitter } from 'lucide-react'
import { categories } from '../data/catalog.js'

export default function Footer() {
  return (
    <footer className="mt-10 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Leaf className="h-5 w-5" />
            </span>
            Quick<span className="text-brand-400">Grocery</span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-brand-200">
            Fresh, organic and everyday groceries delivered straight from local farms to your kitchen.
          </p>
          <div className="mt-5 flex gap-2">
            {[Instagram, Facebook, Twitter].map((Icon, index) => (
              <a
                key={index}
                href="#social"
                onClick={(event) => event.preventDefault()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-brand-600"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Categories</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.slice(1, 6).map((category) => (
              <li key={category.id}>
                <Link
                  to={`/category/${category.id}`}
                  className="text-brand-200 transition hover:text-white"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/products" className="text-brand-200 transition hover:text-white">All Products</Link></li>
            <li><Link to="/cart" className="text-brand-200 transition hover:text-white">Shopping Cart</Link></li>
            <li><Link to="/wishlist" className="text-brand-200 transition hover:text-white">Wishlist</Link></li>
            <li><Link to="/about" className="text-brand-200 transition hover:text-white">About Us</Link></li>
            <li><Link to="/contact" className="text-brand-200 transition hover:text-white">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-3 text-sm text-brand-200">
            <li className="flex items-start gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> 24 Green Market Rd, Fresh City</li>
            <li className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0" /> +1 (800) 555-0199</li>
            <li className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0" /> hello@quickgrocery.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-brand-300">
        &copy; {new Date().getFullYear()} Quick Grocery. All rights reserved.
      </div>
    </footer>
  )
}
