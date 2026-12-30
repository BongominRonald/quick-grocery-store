import { useMemo } from 'react'
import { Search } from 'lucide-react'
import { useStore } from '../context/useStore.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Shop() {
  const { products, categories, searchQuery, selectedCategory, setSearchQuery, setSelectedCategory } = useStore()

  const visible = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [products, searchQuery, selectedCategory])

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Explore Our Store</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">Shop All Products</h1>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 my-8">
        <div className="flex items-center border gap-2 bg-white border-gray-500/30 h-12 max-w-md w-full rounded-full overflow-hidden">
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search products..."
            className="w-full h-full pl-6 outline-none text-sm placeholder-gray-500"
            type="search"
          />
          <button className="bg-secondary text-white h-10 px-6 rounded-full mr-1 flex items-center gap-1">
            <Search className="w-4 h-4" /> Search
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {['All', ...categories.map((category) => category.name)].map((name) => (
            <button
              key={name}
              onClick={() => setSelectedCategory(name)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                selectedCategory === name
                  ? 'bg-primary text-white'
                  : 'bg-white border border-primary text-gray-700 hover:bg-secondary hover:text-white'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-center py-16 text-lg text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 items-center justify-center">
          {visible.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
