import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { formatPrice } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'
import ProductVisual from './ProductVisual.jsx'

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, subtotal, updateQuantity, removeFromCart } = useShop()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-brand-100 px-5 py-4">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink">
                <ShoppingBag className="h-5 w-5 text-brand-600" />
                Your Cart
              </h2>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-slate-500 transition hover:bg-brand-50"
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ProductVisual
                    icon="ShoppingBasket"
                    tint="from-brand-50 to-emerald-50"
                    className="h-24 w-24 rounded-full [&_svg]:h-10 [&_svg]:w-10"
                  />
                  <p className="mt-4 text-base font-bold text-ink">Your cart is empty</p>
                  <p className="mt-1 text-sm text-slate-500">Add some fresh groceries to get started.</p>
                  <Link
                    to="/products"
                    onClick={() => setCartOpen(false)}
                    className="mt-5 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li key={item.id} className="flex gap-3 rounded-2xl border border-brand-100 p-3">
                      <ProductVisual
                        icon={item.icon}
                        tint={item.tint}
                        className="h-16 w-16 shrink-0 rounded-xl [&_svg]:h-7 [&_svg]:w-7"
                      />
                      <div className="flex flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={() => setCartOpen(false)}
                            className="text-sm font-bold text-ink hover:text-brand-700"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-400 transition hover:text-rose-500"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500">{item.unit}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="flex items-center gap-2 rounded-full border border-brand-100 bg-cream px-1.5 py-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="rounded-full p-1 text-brand-700 hover:bg-brand-100"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-5 text-center text-xs font-bold">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="rounded-full p-1 text-brand-700 hover:bg-brand-100"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="text-sm font-extrabold text-brand-700">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-brand-100 bg-cream px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="text-lg font-extrabold text-brand-800">{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {subtotal >= 40
                    ? 'You unlocked free delivery!'
                    : `Add ${formatPrice(40 - subtotal)} more for free delivery`}
                </p>
                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="mt-4 block rounded-full bg-brand-600 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-700"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
