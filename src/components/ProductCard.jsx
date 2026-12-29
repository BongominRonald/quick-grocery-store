import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { formatPrice } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'
import ProductVisual from './ProductVisual.jsx'

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useShop()
  const isSaved = wishlist.some((item) => item.id === product.id)
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative">
        <Link to={`/product/${product.id}`}>
          <ProductVisual
            icon={product.icon}
            tint={product.tint}
            className="h-44 w-full transition duration-300 group-hover:scale-[1.03] [&_svg]:h-20 [&_svg]:w-20"
          />
        </Link>
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white shadow">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-amber-950">
            -{discount}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow transition ${
            isSaved ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span className="capitalize">{product.category}</span>
          <span className="flex items-center gap-1 font-semibold text-amber-600">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="mt-1.5 line-clamp-1 text-base font-bold text-ink transition group-hover:text-brand-700">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-slate-500">{product.unit} &middot; {product.stock} in stock</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div>
            <span className="text-lg font-extrabold text-brand-700">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="ml-1.5 text-xs text-slate-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition hover:bg-brand-700 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
