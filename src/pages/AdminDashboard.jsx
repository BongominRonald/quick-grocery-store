import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { useStore } from '../context/useStore.js'
import { assets } from '../assets/assets.js'

export default function AdminDashboard() {
  const { products, orders, addProduct, deleteProduct, updateOrderStatus } = useStore()
  const [tab, setTab] = useState('products')
  const [form, setForm] = useState({ name: '', price: '', offerPrice: '', weight: '', category: 'Vegetables', smallDesc: '' })

  const handleAdd = (event) => {
    event.preventDefault()
    addProduct({
      ...form,
      price: Number(form.price),
      offerPrice: Number(form.offerPrice),
      longDesc: form.smallDesc,
      image1: assets.organic_fruits,
      image2: assets.organic_vegetables,
    })
    setForm({ name: '', price: '', offerPrice: '', weight: '', category: 'Vegetables', smallDesc: '' })
  }

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Admin Panel</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">Dashboard</h1>

      <div className="flex gap-3 my-8">
        {['products', 'orders'].map((item) => (
          <button
            key={item}
            onClick={() => setTab(item)}
            className={`px-6 py-2 rounded-full capitalize ${
              tab === item ? 'bg-primary text-white' : 'bg-[#FFF4DF] text-gray-700'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'products' ? (
        <>
          <form onSubmit={handleAdd} className="bg-[#FFF4DF] rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <h2 className="col-span-full text-xl font-bold">Add New Product</h2>
            {[
              ['name', 'Product Name'],
              ['price', 'Price'],
              ['offerPrice', 'Offer Price'],
              ['weight', 'Weight'],
              ['category', 'Category'],
              ['smallDesc', 'Short Description'],
            ].map(([name, placeholder]) => (
              <input
                key={name}
                required
                name={name}
                value={form[name]}
                onChange={(event) => setForm((current) => ({ ...current, [name]: event.target.value }))}
                placeholder={placeholder}
                className="border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-secondary"
              />
            ))}
            <button type="submit" className="bg-primary text-white rounded-full py-3 hover:bg-secondary transition-all">
              Add Product
            </button>
          </form>

          <div className="mt-10 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-300">
                  <th className="py-3">Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Offer Price</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-b border-gray-200">
                    <td className="py-3 flex items-center gap-3">
                      <img alt="" className="w-12 h-12 object-contain bg-[#FAFAFA] rounded-lg" src={product.images[0]} />
                      {product.name}
                    </td>
                    <td>{product.category}</td>
                    <td>$ {product.price}</td>
                    <td className="text-secondary font-semibold">$ {product.offerPrice}</td>
                    <td>
                      <button onClick={() => deleteProduct(product._id)} className="text-red-500" aria-label="Delete product">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="flex flex-wrap items-center gap-6 border border-gray-200 rounded-xl p-5">
              <div>
                <p className="font-semibold">{order.date}</p>
                <p className="text-sm text-gray-500">${order.totalAmount}</p>
              </div>
              <p className="text-sm">{order.paymentMethod}</p>
              <p className="text-sm text-gray-500">{order.address?.city || 'Online order'}</p>
              <select
                value={order.status}
                onChange={(event) => updateOrderStatus(order._id, event.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-secondary"
              >
                {['Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
      <Link to="/shop" className="inline-block mt-8 text-primary font-semibold">Back to Shop</Link>
    </div>
  )
}
