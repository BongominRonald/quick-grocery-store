import { assets } from '../assets/assets.js'

export default function About() {
  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">About Us</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">Farm Fresh Groceries</h1>

      <div className="mt-10 grid md:grid-cols-2 gap-8 items-center">
        <img alt="" className="w-full rounded-2xl" src={assets.about_hero} />
        <div className="text-gray-700 leading-relaxed flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Freshness delivered to your doorstep</h2>
          <p>
            We bring carefully selected organic fruits, vegetables, dry fruits, and daily groceries
            straight from trusted farms to your kitchen. Every product is checked for quality before
            it reaches you.
          </p>
          <p>
            Our mission is to make healthy eating simple and affordable, with fast delivery and
            unbeatable prices on the freshest produce every day.
          </p>
          <button className="w-fit px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300">
            EXPLORE MORE
          </button>
        </div>
      </div>

      <div className="mt-16 flex flex-col md:flex-row items-center justify-between gap-10 bg-[#FFF4DF] rounded-2xl p-8">
        <div>
          <h2 className="text-3xl font-bold">Why Choose Us</h2>
          <p className="mt-3 text-gray-600 max-w-lg">
            Authentic organic produce, transparent pricing, and friendly service — everything you need
            for a healthier household in one place.
          </p>
          <div className="flex gap-6 mt-6 font-semibold text-gray-800">
            <span>100% Organic</span>
            <span className="text-secondary">Fast Delivery</span>
            <span>Best Prices</span>
          </div>
        </div>
        <img alt="" className="w-full md:w-1/2 rounded-2xl object-contain" src={assets.organic_fruits} />
      </div>

      <div className="mt-16 flex flex-wrap justify-center gap-5">
        {[assets.brand_1, assets.brand_2, assets.brand_3, assets.brand_4, assets.brand_5].map(
          (brand, index) => (
            <img key={index} alt="" className="w-[200px] h-[200px] object-contain" src={brand} />
          ),
        )}
      </div>
    </div>
  )
}
