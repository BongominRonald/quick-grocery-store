import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { useStore } from '../context/useStore.js'

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false)
  const navigate = useNavigate()
  const { addToCart } = useStore()

  return (
    <div className="w-[250px] h-[350px] rounded-xl bg-[#FAFAFA] p-[20px] hover:border hover:border-secondary hover:transform hover:scale-105 transition-all ease-in-out duration-300">
      <p>{product.weight}</p>
      <div
        className="cursor-pointer"
        onClick={() => navigate(`/product/${product._id}`)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img alt="" src={hovered && product.images[1] ? product.images[1] : product.images[0]} />
      </div>
      <button
        onClick={() => addToCart(product)}
        className="flex items-center justify-center mb-3 w-full py-1 bg-secondary text-white cursor-pointer"
        aria-label={`Add ${product.name} to cart`}
      >
        <ShoppingCart />
      </button>
      <hr className="w-full" />
      <div>
        <p className="text-secondary text-sm font-normal">{product.category}</p>
        <h2 className="text-lg font-semibold text-gray-800" onClick={() => navigate(`/product/${product._id}`)}>
          {product.name}
        </h2>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-base font-normal line-through text-gray-400">$ {product.price} </p>
        <p className="text-lg font-semibold text-gray-800">$ {product.offerPrice} </p>
      </div>
    </div>
  )
}
