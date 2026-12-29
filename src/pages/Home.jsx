import Hero from '../components/Hero.jsx'
import CategoryGrid from '../components/CategoryGrid.jsx'
import ProductSection from '../components/ProductSection.jsx'
import PromoBanner from '../components/PromoBanner.jsx'
import Testimonials from '../components/Testimonials.jsx'
import { products } from '../data/catalog.js'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <ProductSection
        id="best-sellers"
        eyebrow="Customer favorites"
        title="Best Sellers This Week"
        items={products.filter((product) => product.badge === 'Best Seller' || product.rating >= 4.8).slice(0, 8)}
      />
      <PromoBanner />
      <ProductSection
        eyebrow="Picked this morning"
        title="Fresh Fruits & Vegetables"
        items={products.filter((product) => product.category === 'fruits' || product.category === 'vegetables').slice(0, 8)}
        to="/category/fruits"
      />
      <ProductSection
        eyebrow="Daily essentials"
        title="Dairy, Bakery & More"
        items={products.filter((product) => product.category === 'dairy' || product.category === 'bakery').slice(0, 8)}
        to="/category/dairy"
      />
      <Testimonials />
    </>
  )
}
