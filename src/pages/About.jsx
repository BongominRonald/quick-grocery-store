import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Leaf, ShieldCheck, Truck } from 'lucide-react'

const values = [
  { icon: Leaf, title: 'Locally Sourced', text: 'We partner with nearby farms and trusted producers for every item on our shelves.' },
  { icon: Clock, title: 'Same-Day Delivery', text: 'Order in the morning and have fresh groceries at your door by evening.' },
  { icon: ShieldCheck, title: 'Quality First', text: 'Every batch is inspected for freshness before it leaves our warehouse.' },
  { icon: Truck, title: 'Careful Handling', text: 'Chilled, packed and delivered with the care your food deserves.' },
]

export default function About() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="rounded-3xl bg-gradient-to-r from-brand-800 to-emerald-600 px-8 py-14 text-white sm:px-14">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-200">Our Story</p>
        <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Bringing the freshest market to your doorstep
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-100 sm:text-base">
          Quick Grocery started with a simple idea: getting farm-fresh food should be as easy as a few taps.
          We work directly with local growers to bring quality produce, pantry staples and daily essentials
          to your home at honest prices.
        </p>
        <Link
          to="/products"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-800 hover:bg-brand-50"
        >
          Shop With Us <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Icon className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-base font-bold text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
