import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, ShoppingBag } from 'lucide-react'
import { assets } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const { cartCount, wishlist, user, logout } = useStore()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="flex items-center justify-between gap-2 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-4 border-b border-primary bg-white relative transition-all">
      <Link to="/" className="shrink-0">
        <img alt="" className="w-20 sm:w-24 md:w-32 lg:w-36 xl:w-42" src={assets.logo} />
      </Link>

      <div className="hidden sm:flex items-center gap-2 md:gap-4 lg:gap-6 xl:gap-8 whitespace-nowrap">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`text-xs lg:text-sm ${pathname === link.to ? 'text-[#3F730A]  border-b border-primary' : ''}`}
          >
            {link.label}
          </Link>
        ))}
        <button
          onClick={() => navigate('/admin')}
          className="px-2 sm:px-3 lg:px-4 py-1.5 lg:py-2 text-xs lg:text-sm bg-primary text-white cursor-pointer hover:bg-secondary rounded-full transition-all ease-in-out duration-300"
        >
          Admin Dashboard
        </button>

        <div className="relative cursor-pointer shrink-0" onClick={() => navigate('/cart')}>
          <ShoppingBag className="w-4 h-4 lg:w-5 lg:h-5" />
          <button className="absolute -top-2 -right-2 lg:-right-3 text-[10px] lg:text-xs text-white bg-primary font-bold w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] rounded-full">
            {cartCount}
          </button>
        </div>

        <div className="relative cursor-pointer shrink-0" onClick={() => navigate('/wishlist')}>
          <Heart className="w-4 h-4 lg:w-5 lg:h-5" />
          <button className="absolute -top-2 -right-2 lg:-right-3 text-[10px] lg:text-xs text-white bg-primary font-bold w-[16px] h-[16px] lg:w-[20px] lg:h-[20px] rounded-full">
            {wishlist.length}
          </button>
        </div>

        <button
          onClick={() => (user ? logout() : navigate('/login'))}
          className="cursor-pointer px-3 sm:px-5 lg:px-8 py-1.5 lg:py-2 text-xs lg:text-sm bg-primary hover:bg-[#3F730A] transition text-white  duration-300 rounded-full"
        >
          {user ? 'Logout' : 'Login'}
        </button>
      </div>

      <button aria-label="Menu" className="sm:hidden" onClick={() => setMenuOpen((open) => !open)}>
        <svg width="21" height="15" viewBox="0 0 21 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="21" height="1.5" rx=".75" fill="#426287" />
          <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
          <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
        </svg>
      </button>

      <div
        className={`${menuOpen ? 'flex' : 'hidden'} absolute top-full left-0 z-50 w-full bg-white shadow-md py-4 flex-col items-start gap-2 px-5 text-sm sm:hidden`}
      >
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={() => setMenuOpen(false)}
            className={pathname === link.to ? 'text-[#3F730A]  border-b border-primary' : ''}
          >
            {link.label}
          </Link>
        ))}
        <button
          onClick={() => {
            setMenuOpen(false)
            if (user) logout()
            else navigate('/login')
          }}
          className="cursor-pointer px-8 py-2 bg-primary hover:bg-[#3F730A] transition text-white  duration-300 rounded-full"
        >
          {user ? 'Logout' : 'Login'}
        </button>
        <button
          onClick={() => {
            setMenuOpen(false)
            navigate('/admin')
          }}
          className="cursor-pointer px-8 py-2 bg-primary hover:bg-[#3F730A] transition text-white  duration-300 rounded-full"
        >
          Admin dashboard
        </button>
      </div>
    </nav>
  )
}
