import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  Trash2,
  Users,
} from 'lucide-react'
import { assets } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'

const menu = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'orders', label: 'Orders', icon: ClipboardList },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'add', label: 'Add Product', icon: ShoppingBag },
]

export default function AdminDashboard() {
  const { products, orders, user, logout, addProduct, deleteProduct, updateOrderStatus } = useStore()
  const [tab, setTab] = useState('dashboard')
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    offerPrice: '',
    weight: '',
    category: 'Vegetables',
    image1: '',
    image2: '',
  })

  const readFile = (event, key) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setForm((current) => ({ ...current, [key]: reader.result }))
    reader.readAsDataURL(file)
  }

  const handleAdd = (event) => {
    event.preventDefault()
    addProduct({
      ...form,
      price: Number(form.price),
      offerPrice: Number(form.offerPrice),
      longDesc: form.description,
      smallDesc: form.description,
      image1: form.image1 || assets.organic_fruits,
      image2: form.image2 || assets.organic_vegetables,
    })
    setForm({ name: '', description: '', price: '', offerPrice: '', weight: '', category: 'Vegetables', image1: '', image2: '' })
    setTab('products')
  }

  const stats = [
    { label: 'Total Orders', value: '2,847', color: 'text-emerald-600' },
    { label: 'Total Revenue', value: '$ 6,432', color: 'text-primary' },
    { label: 'Pending Orders', value: '325', color: 'text-amber-600' },
    { label: 'Total Products', value: `$${products.length.toFixed(2)}`, color: 'text-secondary' },
  ]

  return (
    <div className="flex min-h-[700px] my-8 rounded-2xl overflow-hidden border border-gray-200 bg-white">
      <aside className="w-56 shrink-0 bg-primary text-white flex flex-col">
        <Link to="/" className="flex items-center gap-2 px-6 py-6 border-b border-white/20">
          <img alt="" className="w-12 h-12 bg-white rounded-lg p-1" src={assets.logo} />
          <span className="font-bold text-lg">ADMIN</span>
        </Link>
        <nav className="flex flex-col p-3 gap-1">
          {menu.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                tab === id ? 'bg-white text-primary' : 'hover:bg-white/15'
              }`}
            >
              <Icon className="w-4 h-4" /> {label}
            </button>
          ))}
        </nav>
        <button
          onClick={logout}
          className="mt-auto flex items-center gap-2 px-6 py-4 text-sm hover:bg-white/15"
        >
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-800 capitalize">{tab === 'add' ? 'Add Product' : tab}</h1>
          <div className="flex items-center gap-3 text-sm">
            <img alt="" className="w-8 h-8 rounded-full object-cover" src={assets.profile_pic} />
            <span>{user?.email || 'admin@gmail.com'}</span>
          </div>
        </header>

        <div className="p-6 flex-1 overflow-x-auto">
          {tab === 'dashboard' && (
            <>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <BarChart3 className="w-4 h-4 text-secondary" /> Dashboard Overview
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="border border-gray-200 rounded-xl p-5 bg-white">
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className={`text-2xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
                  </div>
                ))}
              </div>
              <h2 className="text-lg font-semibold mt-10 mb-4">Latest Orders</h2>
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-3">Order ID</th><th>Date</th><th>Amount</th><th>Payment</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order._id} className="border-b border-gray-100">
                      <td className="py-3">#{order._id}</td>
                      <td>{order.date}</td>
                      <td>$ {order.totalAmount}</td>
                      <td>{order.paymentMethod}</td>
                      <td className="text-secondary font-semibold">{order.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {tab === 'add' && (
            <form onSubmit={handleAdd} className="max-w-3xl space-y-4">
              <h2 className="text-lg font-semibold">Add New Product</h2>
              <div className="flex flex-wrap gap-4">
                <label className="flex-1 min-w-[200px] text-sm font-medium text-gray-700">
                  Product Name
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setForm((c) => ({ ...c, name: event.target.value }))}
                    placeholder="Type here"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-secondary"
                  />
                </label>
                <label className="flex-1 min-w-[200px] text-sm font-medium text-gray-700">
                  Product Description
                  <input
                    required
                    value={form.description}
                    onChange={(event) => setForm((c) => ({ ...c, description: event.target.value }))}
                    placeholder="Type here"
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-secondary"
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-4">
                {[['price', 'Price'], ['offerPrice', 'Offer Price'], ['weight', 'Weight']].map(([name, label]) => (
                  <label key={name} className="flex-1 min-w-[140px] text-sm font-medium text-gray-700">
                    {label}
                    <input
                      required
                      value={form[name]}
                      onChange={(event) => setForm((c) => ({ ...c, [name]: event.target.value }))}
                      placeholder="Type here"
                      className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-secondary"
                    />
                  </label>
                ))}
                <label className="flex-1 min-w-[160px] text-sm font-medium text-gray-700">
                  Category
                  <select
                    value={form.category}
                    onChange={(event) => setForm((c) => ({ ...c, category: event.target.value }))}
                    className="mt-1 w-full border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:border-secondary"
                  >
                    {['Dry Fruits', 'Eggs', 'Flakes', 'Fruits', 'Vegetables', 'Fresh Juices', 'Spices', 'Rice'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="flex flex-wrap gap-4">
                {[['image1', 'Image 1'], ['image2', 'Image 2']].map(([key, label]) => (
                  <label key={key} className="w-32 h-32 border border-gray-300 rounded-lg flex flex-col items-center justify-center text-xs text-gray-500 cursor-pointer overflow-hidden">
                    {form[key] ? (
                      <img alt="" className="w-full h-full object-contain" src={form[key]} />
                    ) : (
                      <><span className="text-2xl">+</span><span>{label}</span></>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={(event) => readFile(event, key)} />
                  </label>
                ))}
              </div>
              <button type="submit" className="px-10 py-2.5 bg-primary text-white rounded-lg hover:bg-secondary transition">
                ADD
              </button>
            </form>
          )}

          {tab === 'products' && (
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th className="py-3">Product</th><th>Category</th><th>Price</th><th>Offer Price</th><th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-b border-gray-100">
                    <td className="py-3 flex items-center gap-3">
                      <img alt="" className="w-12 h-12 object-contain bg-[#FAFAFA] rounded-lg" src={product.images[0]} />
                      {product.name}
                    </td>
                    <td>{product.category}</td>
                    <td>$ {product.price}</td>
                    <td className="text-secondary font-semibold">$ {product.offerPrice}</td>
                    <td>
                      <button onClick={() => deleteProduct(product._id)} className="text-red-500" aria-label="Delete product">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {tab === 'orders' && (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="flex flex-wrap items-center gap-6 border border-gray-200 rounded-xl p-5">
                  <div>
                    <p className="font-semibold">#{order._id}</p>
                    <p className="text-sm text-gray-500">{order.date}</p>
                  </div>
                  <p className="text-sm">$ {order.totalAmount}</p>
                  <p className="text-sm text-gray-500">{order.paymentMethod}</p>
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

          {tab === 'customers' && (
            <div className="space-y-3">
              {['admin@gmail.com', '3Ft7T@example.com', 'farmfreshgroceries'].map((email) => (
                <div key={email} className="flex items-center gap-3 border border-gray-200 rounded-xl p-4">
                  <img alt="" className="w-10 h-10 rounded-full object-cover" src={assets.profile_pic} />
                  <span className="font-medium">{email}</span>
                </div>
              ))}
              <button onClick={() => toast.info('Customer list synced')} className="mt-2 text-sm text-primary font-semibold">
                Refresh Customers
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
