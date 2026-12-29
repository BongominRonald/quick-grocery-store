import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { useShop } from '../context/useShop.js'
import ProductCard from '../components/ProductCard.jsx'

export default function Wishlist() {
  const { wishlist } = useShop()

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">Saved Items</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl border border-brand-100 bg-white py-16 text-center">
          <Heart className="h-14 w-14 text-brand-200" />
          <p className="mt-4 text-lg font-bold text-ink">No saved items yet</p>
          <p className="mt-1 text-sm text-slate-500">Tap the heart on any product to keep it here.</p>
          <Link to="/products" className="mt-6 rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white hover:bg-brand-700">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
