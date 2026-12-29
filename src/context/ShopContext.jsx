import { useEffect, useMemo, useState } from 'react'
import { products } from '../data/catalog.js'
import { ShopContext } from './shopContext.js'

const readStored = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStored('quick-grocery-cart', []))
  const [wishlist, setWishlist] = useState(() => readStored('quick-grocery-wishlist', []))
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    localStorage.setItem('quick-grocery-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('quick-grocery-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(''), 2400)
    return () => clearTimeout(timer)
  }, [toast])

  const addToCart = (product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item,
        )
      }
      return [...current, { ...product, quantity: Math.min(quantity, product.stock) }]
    })
    setToast(`${product.name} added to cart`)
  }

  const updateQuantity = (id, quantity) => {
    setCart((current) =>
      quantity <= 0
        ? current.filter((item) => item.id !== id)
        : current.map((item) =>
            item.id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item,
          ),
    )
  }

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id))
    setToast('Item removed from cart')
  }

  const clearCart = () => setCart([])

  const toggleWishlist = (product) => {
    setWishlist((current) => {
      const exists = current.some((item) => item.id === product.id)
      setToast(exists ? `${product.name} removed from wishlist` : `${product.name} saved to wishlist`)
      return exists ? current.filter((item) => item.id !== product.id) : [...current, product]
    })
  }

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  )

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  )

  const filteredProducts = useMemo(() => {
    const term = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, activeCategory])

  const value = {
    cart,
    wishlist,
    searchQuery,
    activeCategory,
    cartOpen,
    toast,
    cartCount,
    subtotal,
    filteredProducts,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    setSearchQuery,
    setActiveCategory,
    setCartOpen,
  }

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
}
