import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore.js'

export default function MyOrders() {
  const { orders } = useStore()

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Order History</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">My Orders</h1>

      <div className="mt-8 space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="flex flex-wrap items-center gap-6 border border-gray-200 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-secondary" />
              <div>
                <p className="font-semibold">{order.date}</p>
                <p className="text-sm text-gray-500">${order.totalAmount}</p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              <p>{order.paymentMethod}</p>
              <p className="text-gray-400">Payment method</p>
            </div>
            <div className="text-sm text-gray-600">
              <p>{order.items ? `${order.items.length} item(s)` : '3 item(s)'}</p>
              <p className="text-gray-400">Products</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-secondary font-semibold">{order.status}</span>
            </div>
            <Link to="/shop" className="ml-auto px-6 py-2 border border-secondary text-secondary rounded-full hover:bg-secondary hover:text-white transition-all">
              Track Order
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
