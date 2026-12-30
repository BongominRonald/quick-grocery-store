import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useStore } from '../context/useStore.js'

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore()

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Saved Items</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-center py-20 text-lg text-gray-500">Your wishlist is empty.</p>
      ) : (
        <div className="mt-8 divide-y divide-gray-200">
          {wishlist.map((item) => (
            <div key={item._id} className="flex items-center gap-5 py-5">
              <img alt="" className="w-24 h-24 object-contain bg-[#FAFAFA] rounded-xl p-2" src={item.images[0]} />
              <div className="flex-1">
                <p className="text-secondary text-sm">{item.category}</p>
                <Link to={`/product/${item._id}`} className="text-lg font-semibold text-gray-800 hover:text-secondary">
                  {item.name}
                </Link>
                <p className="text-sm font-semibold">$ {item.offerPrice}</p>
              </div>
              <button
                onClick={() => {
                  addToCart(item)
                  toggleWishlist(item)
                }}
                className="px-6 py-2 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300"
              >
                Add to Cart
              </button>
              <button onClick={() => toggleWishlist(item)} className="text-red-500" aria-label="Remove from wishlist">
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
