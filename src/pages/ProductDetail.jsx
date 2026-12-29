import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Heart, Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck } from 'lucide-react'
import { formatPrice, products } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'
import ProductVisual from '../components/ProductVisual.jsx'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart, wishlist, toggleWishlist } = useShop()
  const [quantity, setQuantity] = useState(1)

  const product = products.find((item) => String(item.id) === id)

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-ink">Product not found</h1>
        <Link to="/products" className="mt-5 inline-block rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white">
          Back to Products
        </Link>
      </div>
    )
  }

  const isSaved = wishlist.some((item) => item.id === product.id)
  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900">
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <div className="mt-6 grid gap-10 rounded-3xl border border-brand-100 bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
        <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="relative">
            <ProductVisual
              icon={product.icon}
              tint={product.tint}
              className="h-80 w-full rounded-2xl [&_svg]:h-32 [&_svg]:w-32"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                {product.badge}
              </span>
            )}
          </div>
        </motion.div>

        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600">{product.category}</span>
          <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 font-bold text-amber-600">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {product.rating}
            </span>
            <span className="text-slate-400">({product.reviews} reviews)</span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-500">{product.stock} in stock</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-brand-700">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-slate-400 line-through">{formatPrice(product.oldPrice)}</span>
            )}
            <span className="text-sm text-slate-500">/ {product.unit}</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-600">{product.description}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 rounded-full border border-brand-100 bg-cream px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="rounded-full p-2 text-brand-700 hover:bg-brand-100"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-6 text-center font-bold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
                className="rounded-full p-2 text-brand-700 hover:bg-brand-100"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product, quantity)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-brand-700 active:scale-95"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`flex h-12 w-12 items-center justify-center rounded-full border transition ${
                isSaved
                  ? 'border-rose-200 bg-rose-50 text-rose-500'
                  : 'border-brand-100 bg-white text-slate-400 hover:text-rose-500'
              }`}
            >
              <Heart className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-8 grid gap-3 border-t border-brand-100 pt-6 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-3.5">
              <Truck className="h-5 w-5 shrink-0 text-brand-700" />
              <div>
                <p className="text-xs font-bold text-ink">Fast Delivery</p>
                <p className="text-xs text-slate-500">Free on orders over $40</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-3.5">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-700" />
              <div>
                <p className="text-xs font-bold text-ink">Freshness Promise</p>
                <p className="text-xs text-slate-500">Quality checked daily</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-6 text-2xl font-extrabold text-ink">You Might Also Like</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
