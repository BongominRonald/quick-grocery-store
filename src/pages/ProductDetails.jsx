import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Heart, Minus, Plus, ShoppingCart, Star } from 'lucide-react'
import { useStore } from '../context/useStore.js'
import ProductCard from '../components/ProductCard.jsx'

export default function ProductDetails() {
  const { id } = useParams()
  const { products, addToCart, wishlist, toggleWishlist } = useStore()
  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [tab, setTab] = useState('description')

  const product = products.find((item) => String(item._id) === id)

  if (!product) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/shop" className="inline-block mt-5 px-6 py-2 bg-primary text-white rounded-full">
          Back to Shop
        </Link>
      </div>
    )
  }

  const isSaved = wishlist.some((item) => item._id === product._id)
  const related = products
    .filter((item) => item.category === product.category && item._id !== product._id)
    .slice(0, 5)

  return (
    <div className="py-12">
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <div className="bg-[#FAFAFA] rounded-2xl p-6 flex items-center justify-center h-[420px]">
            <img alt="" className="max-h-full max-w-full object-contain" src={product.images[activeImage]} />
          </div>
          <div className="flex gap-3">
            {product.images.map((image, index) => (
              <img
                key={index}
                alt=""
                onClick={() => setActiveImage(index)}
                className={`w-24 h-24 object-contain rounded-xl bg-[#FAFAFA] p-2 cursor-pointer border-2 ${
                  activeImage === index ? 'border-secondary' : 'border-transparent'
                }`}
                src={image}
              />
            ))}
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-4">
          <p className="text-secondary font-semibold">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-1 text-amber-500">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="w-4 h-4 fill-current" />
            ))}
            <span className="text-sm text-gray-500 ml-2">(122)</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-semibold text-gray-800">$ {product.offerPrice}</span>
            <span className="text-xl line-through text-gray-400">$ {product.price}</span>
            <span className="text-sm text-gray-500">({product.weight})</span>
          </div>
          <p className="text-sm text-gray-600">{product.smallDesc}</p>

          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center border border-gray-300 rounded-full">
              <button
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="px-4 py-2"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-3 font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((value) => value + 1)}
                className="px-4 py-2"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={() => {
                for (let index = 0; index < quantity; index += 1) addToCart(product)
              }}
              className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4" /> ADD TO CART
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`p-3 rounded-full border ${
                isSaved ? 'border-rose-400 text-rose-500 bg-rose-50' : 'border-gray-300 text-gray-600'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          <div className="mt-6">
            <div className="flex gap-6 border-b border-gray-200">
              <button
                onClick={() => setTab('description')}
                className={`pb-3 font-semibold ${tab === 'description' ? 'text-secondary border-b-2 border-secondary' : 'text-gray-500'}`}
              >
                Product Description
              </button>
              <button
                onClick={() => setTab('reviews')}
                className={`pb-3 font-semibold ${tab === 'reviews' ? 'text-secondary border-b-2 border-secondary' : 'text-gray-500'}`}
              >
                Reviews (122)
              </button>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mt-4">
              {tab === 'description' ? product.longDesc : 'Great quality and freshness. Customers love this product!'}
            </p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16">
          <div className="flex items-center">
            <h2 className="max-w-lg text-lg font-medium">Related Products</h2>
            <div className="ml-1 w-20 flex border-b border-secondary border-2" />
          </div>
          <h2 className="mt-4 text-secondary font-extrabold text-3xl">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 items-center justify-center mt-8">
            {related.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
