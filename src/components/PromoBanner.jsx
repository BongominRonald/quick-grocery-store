import { Link } from 'react-router-dom'
import { ArrowRight, Clock, ShieldCheck, Truck } from 'lucide-react'

const perks = [
  { icon: Truck, title: 'Fast Delivery', text: 'At your door in under 60 minutes' },
  { icon: ShieldCheck, title: 'Quality Guaranteed', text: 'Freshness checked on every order' },
  { icon: Clock, title: 'Easy Returns', text: 'Not happy? We replace it free' },
]

export default function PromoBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-7 py-10 text-white sm:px-12 sm:py-14">
        <span className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-brand-600/30" />
        <span className="absolute -bottom-16 left-1/3 h-52 w-52 rounded-full bg-emerald-500/20" />
        <div className="relative grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-brand-300">Weekly Special</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">
              Save up to 25% on everyday essentials
            </h2>
            <p className="mt-3 max-w-md text-sm text-brand-100">
              Fill your basket with fresh produce and pantry favorites while the offer lasts.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-amber-950 transition hover:bg-amber-300"
            >
              Grab the deal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-1">
            {perks.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                  <Icon className="h-5 w-5 text-brand-200" />
                </span>
                <div>
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="text-xs text-brand-100">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
