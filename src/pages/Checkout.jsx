import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/useStore.js'
import { assets } from '../assets/assets.js'

export default function Checkout() {
  const { cart, subtotal, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('COD')

  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    if (cart.length === 0) return
    placeOrder({ address: form, paymentMethod })
    navigate('/my-orders')
  }

  if (cart.length === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Nothing to checkout</h1>
        <Link to="/shop" className="inline-block mt-5 px-6 py-2 bg-primary text-white rounded-full">
          Shop Now
        </Link>
      </div>
    )
  }

  const fields = [
    ['firstName', 'First Name'],
    ['lastName', 'Last Name'],
    ['email', 'Email'],
    ['street', 'Street'],
    ['city', 'City'],
    ['state', 'State'],
    ['zipcode', 'Zipcode'],
    ['country', 'Country'],
    ['phone', 'Phone'],
  ]

  return (
    <div className="py-12">
      <h1 className="text-secondary font-extrabold text-3xl">Checkout</h1>
      <form onSubmit={handleSubmit} className="mt-8 flex flex-col lg:flex-row gap-10">
        <div className="flex-1">
          <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map(([name, label]) => (
              <input
                key={name}
                required
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={label}
                className={`border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary ${
                  name === 'email' ? 'sm:col-span-2' : ''
                }`}
              />
            ))}
          </div>
          <h2 className="text-xl font-semibold mt-8 mb-4">Payment Method</h2>
          <div className="flex flex-col gap-3">
            {[
              { value: 'COD', label: 'Cash On Delivery' },
              { value: 'ONLINE', label: 'Online Payment' },
            ].map((option) => (
              <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={option.value}
                  checked={paymentMethod === option.value}
                  onChange={(event) => setPaymentMethod(event.target.value)}
                  className="accent-secondary"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <div className="flex gap-4 items-center mt-5">
            <img alt="" className="w-24" src={assets.payment} />
            <button type="submit" className="px-10 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300">
              PLACE ORDER
            </button>
          </div>
        </div>

        <div className="lg:w-96 h-fit bg-[#FFF4DF] p-6 rounded-2xl">
          <h2 className="text-2xl font-bold">Order Summary</h2>
          <div className="mt-5 divide-y divide-gray-200">
            {cart.map((item) => (
              <div key={item._id} className="flex items-center gap-3 py-3">
                <img alt="" className="w-14 h-14 object-contain bg-white rounded-lg p-1" src={item.images[0]} />
                <div className="flex-1 text-sm">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-gray-500">{item.quantity} x $ {item.offerPrice}</p>
                </div>
                <p className="font-semibold">$ {(item.offerPrice * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-5 pt-4 border-t border-gray-300 text-xl font-bold">
            <span>Total</span>
            <span className="text-secondary">$ {subtotal.toFixed(2)}</span>
          </div>
        </div>
      </form>
    </div>
  )
}
