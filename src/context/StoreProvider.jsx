import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'
import {
  assets,
  blogs,
  categories as initialCategories,
  myOrders,
  products as initialProducts,
} from '../assets/assets.js'
import { StoreContext } from './storeContext.js'

const readStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export default function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => readStored('grocery-products', initialProducts))
  const [categories] = useState(initialCategories)
  const [cart, setCart] = useState(() => readStored('grocery-cart', []))
  const [wishlist, setWishlist] = useState(() => readStored('grocery-wishlist', []))
  const [orders, setOrders] = useState(() => readStored('grocery-orders', myOrders))
  const [user, setUser] = useState(() => readStored('grocery-user', null))
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [token, setToken] = useState(() => readStored('grocery-token', null))

  useEffect(() => localStorage.setItem('grocery-cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('grocery-wishlist', JSON.stringify(wishlist)), [wishlist])
  useEffect(() => localStorage.setItem('grocery-orders', JSON.stringify(orders)), [orders])
  useEffect(() => localStorage.setItem('grocery-user', JSON.stringify(user)), [user])
  useEffect(() => localStorage.setItem('grocery-products', JSON.stringify(products)), [products])
  useEffect(() => localStorage.setItem('grocery-token', JSON.stringify(token)), [token])

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item._id === product._id)
      if (existing) {
        return current.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
    toast.success(`${product.name} added to cart`)
  }

  const updateQuantity = (id, delta) => {
    setCart((current) =>
      current
        .map((item) =>
          item._id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item._id !== id))
    toast.info('Item removed from cart')
  }

  const clearCart = () => setCart([])

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const exists = current.some((item) => item._id === product._id)
      toast.success(exists ? 'Removed from wishlist' : 'Added to wishlist')
      return exists
        ? current.filter((item) => item._id !== product._id)
        : [...current, product]
    })
  }

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  )

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.offerPrice * item.quantity, 0),
    [cart],
  )

  const placeOrder = ({ address, paymentMethod }) => {
    const order = {
      _id: Date.now(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Processing',
      totalAmount: Number(subtotal.toFixed(2)),
      paymentMethod,
      address,
      items: cart,
    }
    setOrders((current) => [order, ...current])
    clearCart()
    toast.success('Order placed successfully')
    return order
  }

  const addProduct = (product) => {
    const next = {
      ...product,
      _id: Date.now(),
      images: [product.image1 || assets.organic_fruits, product.image2 || assets.organic_vegetables],
    }
    delete next.image1
    delete next.image2
    setProducts((current) => [next, ...current])
    toast.success('Product added')
  }

  const updateProduct = (id, updates) => {
    setProducts((current) =>
      current.map((item) => (item._id === id ? { ...item, ...updates } : item)),
    )
    toast.success('Product updated')
  }

  const deleteProduct = (id) => {
    setProducts((current) => current.filter((item) => item._id !== id))
    toast.success('Product deleted')
  }

  const updateOrderStatus = (id, status) => {
    setOrders((current) =>
      current.map((item) => (item._id === id ? { ...item, status } : item)),
    )
    toast.success('Order status updated')
  }

  const login = (email, name = 'Admin') => {
    const account = { email, name, role: 'admin' }
    setUser(account)
    setToken(`token-${Date.now()}`)
    toast.success('Logged in successfully')
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    toast.info('Logged out')
  }

  const value = {
    assets,
    blogs,
    categories,
    products,
    cart,
    wishlist,
    orders,
    user,
    token,
    searchQuery,
    selectedCategory,
    cartCount,
    subtotal,
    setSearchQuery,
    setSelectedCategory,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    placeOrder,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    login,
    logout,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
