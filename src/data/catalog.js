export const categories = [
  { id: 'all', name: 'All Products', icon: 'LayoutGrid', color: 'from-brand-500 to-brand-700' },
  { id: 'fruits', name: 'Fresh Fruits', icon: 'Apple', color: 'from-rose-400 to-red-500' },
  { id: 'vegetables', name: 'Vegetables', icon: 'Carrot', color: 'from-orange-400 to-amber-500' },
  { id: 'dairy', name: 'Dairy & Eggs', icon: 'Milk', color: 'from-sky-400 to-blue-500' },
  { id: 'bakery', name: 'Bakery', icon: 'Croissant', color: 'from-amber-400 to-yellow-600' },
  { id: 'seafood', name: 'Seafood', icon: 'Fish', color: 'from-cyan-400 to-teal-600' },
  { id: 'beverages', name: 'Beverages', icon: 'CupSoda', color: 'from-violet-400 to-purple-600' },
  { id: 'grains', name: 'Grains & Pulses', icon: 'Wheat', color: 'from-lime-400 to-green-600' },
]

export const products = [
  { id: 1, name: 'Organic Red Apples', category: 'fruits', price: 4.5, oldPrice: 5.8, unit: '1 kg', rating: 4.9, reviews: 128, badge: 'Best Seller', stock: 32, icon: 'Apple', tint: 'from-rose-100 to-red-50', description: 'Crisp, sweet apples sourced from certified organic orchards.' },
  { id: 2, name: 'Fresh Bananas', category: 'fruits', price: 2.2, oldPrice: 2.8, unit: '1 dozen', rating: 4.7, reviews: 94, badge: 'Fresh', stock: 45, icon: 'Apple', tint: 'from-yellow-100 to-amber-50', description: 'Naturally ripened bananas, perfect for breakfast or smoothies.' },
  { id: 3, name: 'Strawberries', category: 'fruits', price: 6.4, oldPrice: 7.5, unit: '500 g', rating: 4.8, reviews: 76, badge: 'Seasonal', stock: 18, icon: 'Cherry', tint: 'from-pink-100 to-rose-50', description: 'Juicy, hand-picked strawberries packed at peak freshness.' },
  { id: 4, name: 'Seedless Watermelon', category: 'fruits', price: 7.9, oldPrice: 9.2, unit: '1 piece', rating: 4.6, reviews: 52, badge: null, stock: 12, icon: 'Apple', tint: 'from-emerald-100 to-green-50', description: 'Sweet and refreshing watermelon, chilled and ready to slice.' },
  { id: 5, name: 'Fresh Carrots', category: 'vegetables', price: 1.8, oldPrice: 2.4, unit: '1 kg', rating: 4.8, reviews: 88, badge: 'Organic', stock: 40, icon: 'Carrot', tint: 'from-orange-100 to-amber-50', description: 'Crunchy farm-fresh carrots rich in beta-carotene.' },
  { id: 6, name: 'Roma Tomatoes', category: 'vegetables', price: 2.6, oldPrice: 3.2, unit: '1 kg', rating: 4.7, reviews: 65, badge: 'Fresh', stock: 36, icon: 'Carrot', tint: 'from-red-100 to-orange-50', description: 'Vine-ripened tomatoes ideal for salads and sauces.' },
  { id: 7, name: 'Broccoli Crowns', category: 'vegetables', price: 3.4, oldPrice: 4.1, unit: '500 g', rating: 4.5, reviews: 41, badge: null, stock: 22, icon: 'Sprout', tint: 'from-green-100 to-lime-50', description: 'Tight, dark-green broccoli crowns harvested daily.' },
  { id: 8, name: 'Baby Spinach', category: 'vegetables', price: 2.9, oldPrice: null, unit: '250 g', rating: 4.6, reviews: 37, badge: 'Organic', stock: 20, icon: 'Sprout', tint: 'from-emerald-100 to-teal-50', description: 'Tender spinach leaves, washed and ready to cook.' },
  { id: 9, name: 'Whole Milk', category: 'dairy', price: 3.1, oldPrice: 3.6, unit: '1 L', rating: 4.9, reviews: 142, badge: 'Best Seller', stock: 50, icon: 'Milk', tint: 'from-sky-100 to-blue-50', description: 'Farm-fresh whole milk with a rich, creamy taste.' },
  { id: 10, name: 'Free-Range Eggs', category: 'dairy', price: 4.2, oldPrice: 4.9, unit: '12 pcs', rating: 4.8, reviews: 110, badge: 'Organic', stock: 28, icon: 'Egg', tint: 'from-amber-100 to-yellow-50', description: 'Large brown eggs from pasture-raised hens.' },
  { id: 11, name: 'Greek Yogurt', category: 'dairy', price: 3.8, oldPrice: 4.5, unit: '500 g', rating: 4.7, reviews: 68, badge: null, stock: 24, icon: 'Milk', tint: 'from-indigo-100 to-sky-50', description: 'Thick, tangy strained yogurt with live cultures.' },
  { id: 12, name: 'Aged Cheddar', category: 'dairy', price: 6.9, oldPrice: 7.9, unit: '300 g', rating: 4.9, reviews: 55, badge: 'New', stock: 16, icon: 'Milk', tint: 'from-yellow-100 to-amber-50', description: 'Sharp cheddar matured for 12 months.' },
  { id: 13, name: 'Artisan Sourdough', category: 'bakery', price: 5.5, oldPrice: 6.2, unit: '1 loaf', rating: 4.9, reviews: 97, badge: 'Best Seller', stock: 15, icon: 'Croissant', tint: 'from-amber-100 to-orange-50', description: 'Slow-fermented sourdough with a crisp golden crust.' },
  { id: 14, name: 'Butter Croissants', category: 'bakery', price: 4.8, oldPrice: null, unit: '4 pcs', rating: 4.8, reviews: 73, badge: 'Fresh', stock: 19, icon: 'Croissant', tint: 'from-yellow-100 to-amber-50', description: 'Flaky, buttery croissants baked fresh every morning.' },
  { id: 15, name: 'Whole Grain Bagels', category: 'bakery', price: 3.6, oldPrice: 4.0, unit: '6 pcs', rating: 4.5, reviews: 34, badge: null, stock: 21, icon: 'Croissant', tint: 'from-orange-100 to-amber-50', description: 'Chewy whole grain bagels, great for sandwiches.' },
  { id: 16, name: 'Atlantic Salmon Fillet', category: 'seafood', price: 12.9, oldPrice: 15.5, unit: '500 g', rating: 4.9, reviews: 62, badge: 'Fresh', stock: 10, icon: 'Fish', tint: 'from-cyan-100 to-sky-50', description: 'Responsibly sourced salmon fillet, rich in omega-3.' },
  { id: 17, name: 'Tiger Prawns', category: 'seafood', price: 11.4, oldPrice: 13.0, unit: '400 g', rating: 4.7, reviews: 48, badge: null, stock: 9, icon: 'Fish', tint: 'from-rose-100 to-orange-50', description: 'Peeled and deveined tiger prawns, ready to cook.' },
  { id: 18, name: 'Fresh Cod Fillet', category: 'seafood', price: 9.8, oldPrice: null, unit: '500 g', rating: 4.6, reviews: 31, badge: 'New', stock: 11, icon: 'Fish', tint: 'from-teal-100 to-cyan-50', description: 'Mild, flaky white fish delivered on ice.' },
  { id: 19, name: 'Cold-Pressed Orange Juice', category: 'beverages', price: 4.4, oldPrice: 5.2, unit: '1 L', rating: 4.8, reviews: 84, badge: 'Fresh', stock: 30, icon: 'CupSoda', tint: 'from-orange-100 to-yellow-50', description: '100% freshly squeezed oranges, no added sugar.' },
  { id: 20, name: 'Green Tea Pack', category: 'beverages', price: 5.2, oldPrice: 6.0, unit: '25 bags', rating: 4.6, reviews: 47, badge: null, stock: 26, icon: 'CupSoda', tint: 'from-green-100 to-emerald-50', description: 'Antioxidant-rich green tea with a light, grassy note.' },
  { id: 21, name: 'Sparkling Mineral Water', category: 'beverages', price: 3.0, oldPrice: null, unit: '6 x 500 ml', rating: 4.5, reviews: 39, badge: null, stock: 44, icon: 'CupSoda', tint: 'from-sky-100 to-cyan-50', description: 'Crisp sparkling water with naturally occurring minerals.' },
  { id: 22, name: 'Jasmine Basmati Rice', category: 'grains', price: 8.5, oldPrice: 10.0, unit: '2 kg', rating: 4.9, reviews: 118, badge: 'Best Seller', stock: 25, icon: 'Wheat', tint: 'from-amber-100 to-stone-50', description: 'Aromatic long-grain basmati rice aged to perfection.' },
  { id: 23, name: 'Red Lentils', category: 'grains', price: 3.9, oldPrice: 4.6, unit: '1 kg', rating: 4.7, reviews: 58, badge: 'Organic', stock: 34, icon: 'Wheat', tint: 'from-orange-100 to-rose-50', description: 'Protein-packed red lentils for soups and dals.' },
  { id: 24, name: 'Rolled Oats', category: 'grains', price: 4.1, oldPrice: null, unit: '1 kg', rating: 4.8, reviews: 71, badge: null, stock: 29, icon: 'Wheat', tint: 'from-yellow-100 to-amber-50', description: 'Whole grain rolled oats for hearty morning bowls.' },
]

export const heroSlides = [
  {
    id: 1,
    eyebrow: 'Farm to doorstep',
    title: 'Fresh groceries, delivered in minutes',
    description: 'Hand-picked produce, pantry staples and daily essentials at prices you will love.',
    cta: 'Shop Now',
    to: '/products',
    gradient: 'from-brand-700 via-brand-600 to-emerald-500',
    icon: 'ShoppingBasket',
  },
  {
    id: 2,
    eyebrow: '100% Organic',
    title: 'Good food starts with good roots',
    description: 'Certified organic fruits and vegetables from local growers, picked at peak ripeness.',
    cta: 'Explore Organic',
    to: '/category/fruits',
    gradient: 'from-emerald-800 via-green-700 to-lime-600',
    icon: 'Sprout',
  },
  {
    id: 3,
    eyebrow: 'Free delivery over $40',
    title: 'Stock your pantry without the trip',
    description: 'Bakery, dairy, seafood and more — all in one basket, right on your schedule.',
    cta: 'Browse All',
    to: '/products',
    gradient: 'from-teal-800 via-emerald-700 to-brand-500',
    icon: 'Truck',
  },
]

export const testimonials = [
  { id: 1, name: 'Ayesha Rahman', role: 'Home Cook', quote: 'The produce arrives so fresh and the delivery is always on time. I have stopped going to the supermarket entirely.' },
  { id: 2, name: 'Daniel Brooks', role: 'Weekly Shopper', quote: 'Everything is neatly packed and the prices are fair. The sourdough and salmon are now staples in our house.' },
  { id: 3, name: 'Priya Nair', role: 'Busy Parent', quote: 'Ordering takes two minutes and I can trust the quality every single week. Easily the best grocery experience online.' },
  { id: 4, name: 'Marcus Lee', role: 'Fitness Enthusiast', quote: 'Consistent organic options and accurate stock levels. It makes meal prep so much simpler.' },
]

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value)
