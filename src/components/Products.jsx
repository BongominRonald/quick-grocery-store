import { products } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'
import ProductCard from './ProductCard.jsx'

export default function Products({ items, eyebrow = 'Recently Arrived Products', title = 'Pick Your Favorite One' }) {
  const { products: storeProducts } = useStore()
  const list = items || (storeProducts.length ? storeProducts : products)

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">{eyebrow}</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h2 className="mt-4 text-secondary font-extrabold text-3xl">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 items-center justify-center mt-8">
        {list.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}
