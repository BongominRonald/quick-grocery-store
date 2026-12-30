import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useStore } from '../context/useStore.js'

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useStore()

  return (
    <div className="py-12">
      <h1 className="text-secondary font-extrabold text-3xl">My Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center text-lg py-20 text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-10 mt-8">
          <div className="flex-1 divide-y divide-gray-200">
            {cart.map((item) => (
              <div key={item._id} className="flex items-center gap-5 py-5">
                <img alt="" className="w-24 h-24 object-contain bg-[#FAFAFA] rounded-xl p-2" src={item.images[0]} />
                <div className="flex-1">
                  <p className="text-secondary text-sm">{item.category}</p>
                  <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-sm text-gray-500">$ {item.offerPrice} / {item.weight}</p>
                </div>
                <div className="flex items-center border border-gray-300 rounded-full">
                  <button onClick={() => updateQuantity(item._id, -1)} className="px-3 py-1.5" aria-label="Decrease quantity">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, 1)} className="px-3 py-1.5" aria-label="Increase quantity">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <p className="font-semibold w-20 text-right">$ {(item.offerPrice * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700" aria-label="Remove item">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
          <div className="lg:w-96 h-fit bg-[#FFF4DF] p-6 rounded-2xl">
            <h2 className="text-2xl font-bold">Cart Totals</h2>
            <div className="flex justify-between mt-6 text-lg">
              <span>Subtotal</span>
              <span>$ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mt-3 text-lg">
              <span>Delivery Fee</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between mt-4 pt-4 border-t border-gray-300 text-xl font-bold">
              <span>Total</span>
              <span className="text-secondary">$ {subtotal.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              className="block text-center mt-6 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300"
            >
              PROCEED TO CHECKOUT
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
