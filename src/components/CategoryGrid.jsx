import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { categories } from '../data/catalog.js'
import ProductVisual from './ProductVisual.jsx'

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Browse by aisle</p>
          <h2 className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">Shop Fresh Categories</h2>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900"
        >
          View all products
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4">
        {categories.slice(1).map((category, index) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
          >
            <Link
              to={`/category/${category.id}`}
              className="group flex flex-col items-center rounded-2xl border border-brand-100 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-md"
            >
              <ProductVisual
                icon={category.icon}
                tint="from-brand-50 to-emerald-50"
                className="h-20 w-20 rounded-2xl transition group-hover:scale-105 [&_svg]:h-9 [&_svg]:w-9"
              />
              <h3 className="mt-3.5 text-sm font-bold text-ink group-hover:text-brand-700">
                {category.name}
              </h3>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
