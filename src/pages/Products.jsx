import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { categories, products } from '../data/catalog.js'
import { useShop } from '../context/useShop.js'
import ProductCard from '../components/ProductCard.jsx'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
]

export default function Products() {
  const { category: categoryParam } = useParams()
  const navigate = useNavigate()
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory } = useShop()
  const [sortBy, setSortBy] = useState('featured')
  const [maxPrice, setMaxPrice] = useState(20)

  const currentCategory = categoryParam && categories.some((c) => c.id === categoryParam)
    ? categoryParam
    : 'all'
  const categoryTitle = categories.find((c) => c.id === currentCategory)?.name || 'All Products'

  const visibleProducts = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    const filtered = products.filter((product) => {
      const matchesCategory = currentCategory === 'all' || product.category === currentCategory
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch && product.price <= maxPrice
    })

    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') return [...filtered].sort((a, b) => b.rating - a.rating)
    return filtered
  }, [currentCategory, searchQuery, maxPrice, sortBy])

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Our Catalog</p>
        <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">{categoryTitle}</h1>
        <p className="mt-2 text-sm text-slate-500">
          Showing {visibleProducts.length} of {products.length} fresh products
        </p>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-2">
        {categories.map((category) => {
          const selected = (categoryParam || activeCategory) === category.id
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => {
                setActiveCategory(category.id)
                setSearchQuery('')
                navigate(category.id === 'all' ? '/products' : `/category/${category.id}`)
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'border border-brand-100 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700'
              }`}
            >
              {category.name}
            </button>
          )
        })}
      </div>

      <div className="mb-7 grid gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-sm sm:grid-cols-3">
        <div className="relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm outline-none focus:border-brand-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-ink"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-brand-100 bg-cream px-3 py-2">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-brand-600" />
          <label htmlFor="max-price" className="whitespace-nowrap text-xs font-semibold text-slate-600">
            Max ${maxPrice}
          </label>
          <input
            id="max-price"
            type="range"
            min="2"
            max="20"
            step="1"
            value={maxPrice}
            onChange={(event) => setMaxPrice(Number(event.target.value))}
            className="w-full accent-brand-600"
          />
        </div>
        <select
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
          className="rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-medium text-ink outline-none focus:border-brand-500"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-brand-100 bg-white py-16 text-center">
          <p className="text-lg font-bold text-ink">No products found</p>
          <p className="mt-1 text-sm text-slate-500">Try another search or adjust your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('all')
              setMaxPrice(20)
            }}
            className="mt-5 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
