import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { products } from '../data/catalog.js'
import ProductCard from './ProductCard.jsx'

export default function ProductSection({
  title,
  eyebrow = 'Hand-picked for you',
  items = products.slice(0, 8),
  to = '/products',
  id,
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">{eyebrow}</p>
          <h2 className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">{title}</h2>
        </div>
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700 transition hover:bg-brand-100"
        >
          See more
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
