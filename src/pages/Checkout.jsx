import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, CreditCard, MapPin, Truck } from 'lucide-react'
import { formatPrice } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'

export default function Checkout() {
  const { cart, subtotal, clearCart } = useShop()
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    payment: 'card',
  })

  const delivery = subtotal >= 40 || subtotal === 0 ? 0 : 4.99
  const total = subtotal + delivery

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    clearCart()
    setPlaced(true)
  }

  if (placed) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <CheckCircle2 className="mx-auto h-16 w-16 text-brand-600" />
        <h1 className="mt-5 text-3xl font-extrabold text-ink">Order Confirmed!</h1>
        <p className="mt-2 text-sm text-slate-600">
          Thanks, {form.fullName || 'friend'}. Your groceries are being packed and will be on their way shortly.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-block rounded-full bg-brand-600 px-7 py-3 text-sm font-bold text-white hover:bg-brand-700"
        >
          Continue Shopping
        </Link>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold text-ink">Nothing to check out yet</h1>
        <p className="mt-2 text-sm text-slate-600">Add a few items to your cart before placing an order.</p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-brand-600 px-7 py-3 text-sm font-bold text-white hover:bg-brand-700"
        >
          Browse Products
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Almost There</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <MapPin className="h-5 w-5 text-brand-600" /> Delivery Details
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Jane Doe' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'jane@example.com' },
                { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1 555 000 1234' },
                { name: 'city', label: 'City', type: 'text', placeholder: 'Fresh City' },
              ].map((field) => (
                <label key={field.name} className="block text-sm font-semibold text-slate-700">
                  {field.label}
                  <input
                    required
                    name={field.name}
                    type={field.type}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="mt-1.5 w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-normal outline-none focus:border-brand-500 focus:bg-white"
                  />
                </label>
              ))}
              <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
                Delivery Address
                <textarea
                  required
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Street, apartment, landmarks..."
                  className="mt-1.5 w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-normal outline-none focus:border-brand-500 focus:bg-white"
                />
              </label>
            </div>
          </div>

          <div className="border-t border-brand-100 pt-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
              <CreditCard className="h-5 w-5 text-brand-600" /> Payment Method
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { value: 'card', label: 'Card', icon: CreditCard },
                { value: 'cod', label: 'Cash on Delivery', icon: Truck },
                { value: 'wallet', label: 'Digital Wallet', icon: CheckCircle2 },
              ].map(({ value, label, icon: Icon }) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3.5 text-sm font-semibold transition ${
                    form.payment === value
                      ? 'border-brand-600 bg-brand-50 text-brand-800'
                      : 'border-brand-100 text-slate-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={form.payment === value}
                    onChange={handleChange}
                    className="accent-brand-600"
                  />
                  <Icon className="h-4 w-4" />
                  {label}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-brand-600 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            Place Order &middot; {formatPrice(total)}
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-brand-100 bg-white p-6 shadow-sm lg:sticky lg:top-36">
          <h2 className="text-lg font-extrabold text-ink">Your Order</h2>
          <ul className="mt-4 divide-y divide-brand-50">
            {cart.map((item) => (
              <li key={item.id} className="flex justify-between gap-3 py-2.5 text-sm">
                <span className="text-slate-600">
                  {item.name} <span className="text-slate-400">x{item.quantity}</span>
                </span>
                <span className="font-semibold text-ink">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-brand-100 pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Delivery</dt><dd>{delivery === 0 ? 'Free' : formatPrice(delivery)}</dd></div>
            <div className="flex justify-between border-t border-brand-100 pt-3 text-base font-extrabold text-brand-700">
              <dt>Total</dt><dd>{formatPrice(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
