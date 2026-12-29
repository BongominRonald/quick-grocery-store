import { Link } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { formatPrice } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'
import ProductVisual from '../components/ProductVisual.jsx'

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart, clearCart } = useShop()
  const delivery = subtotal >= 40 || subtotal === 0 ? 0 : 4.99
  const total = subtotal + delivery

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Your Basket</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-brand-100 bg-white py-16 text-center">
          <ProductVisual
            icon="ShoppingBasket"
            tint="from-brand-50 to-emerald-50"
            className="h-28 w-28 rounded-full [&_svg]:h-12 [&_svg]:w-12"
          />
          <p className="mt-5 text-lg font-bold text-ink">Your cart is empty</p>
          <p className="mt-1 text-sm text-slate-500">Looks like you have not picked any fresh items yet.</p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700"
          >
            Browse Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-600">{cart.length} items in your cart</p>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-semibold text-rose-500 hover:text-rose-700"
              >
                Clear Cart
              </button>
            </div>
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:flex-nowrap"
              >
                <ProductVisual
                  icon={item.icon}
                  tint={item.tint}
                  className="h-20 w-20 shrink-0 rounded-xl [&_svg]:h-9 [&_svg]:w-9"
                />
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${item.id}`} className="text-base font-bold text-ink hover:text-brand-700">
                    {item.name}
                  </Link>
                  <p className="text-xs text-slate-500">{item.unit}</p>
                  <p className="mt-1 text-sm font-extrabold text-brand-700">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-brand-100 bg-cream px-2 py-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="rounded-full p-1.5 text-brand-700 hover:bg-brand-100"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-sm font-bold">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="rounded-full p-1.5 text-brand-700 hover:bg-brand-100"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-full p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-500"
                    aria-label={`Remove ${item.name}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-brand-100 bg-white p-6 shadow-sm lg:sticky lg:top-36">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-ink">
              <ShoppingBag className="h-5 w-5 text-brand-600" /> Order Summary
            </h2>
            <dl className="mt-5 space-y-3 border-b border-brand-100 pb-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Subtotal</dt>
                <dd className="font-semibold">{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Delivery</dt>
                <dd className="font-semibold">{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-bold text-ink">Total</span>
              <span className="text-2xl font-extrabold text-brand-700">{formatPrice(total)}</span>
            </div>
            {subtotal < 40 && (
              <p className="mt-3 rounded-xl bg-brand-50 px-3 py-2 text-xs text-brand-800">
                Add {formatPrice(40 - subtotal)} more to get free delivery.
              </p>
            )}
            <Link
              to="/checkout"
              className="mt-6 block rounded-full bg-brand-600 py-3.5 text-center text-sm font-bold text-white transition hover:bg-brand-700"
            >
              Proceed to Checkout
            </Link>
            <Link
              to="/products"
              className="mt-3 block text-center text-xs font-semibold text-brand-700 hover:text-brand-900"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  )
}
