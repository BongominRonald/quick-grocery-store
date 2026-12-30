import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'

export default function Banner() {
  const navigate = useNavigate()
  const { setSelectedCategory } = useStore()

  const viewItems = (category) => {
    setSelectedCategory(category)
    navigate('/shop')
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="bg-[#FDF5F1] flex flex-col md:flex-row gap-5 items-center justify-between p-4 rounded-2xl">
          <div className="flex flex-col gap-3">
            <h1 className="text-primary text-2xl font-bold uppercase">Healty Organic Fruits</h1>
            <h2 className="text-2xl font-semibold text-secondary">Get 20% Flat Off</h2>
            <button
              onClick={() => viewItems('Fruits')}
              className="px-6 py-3 bg-secondary text-white hover:bg-primary transition-all ease-in-out duration-300 cursor-pointer"
            >
              View all items
            </button>
          </div>
          <img alt="" className="w-1/2" src={assets.organic_fruits} />
        </div>

        <div className="bg-[#EEF9FC] flex flex-col md:flex-row gap-5 items-center justify-between p-4 rounded-2xl">
          <div className="flex flex-col gap-3">
            <h1 className="text-primary text-2xl font-bold uppercase">Get 10% Flat Offer on</h1>
            <h2 className="text-2xl font-semibold text-secondary">Fresh Organic Vegetables</h2>
            <button
              onClick={() => viewItems('Vegetables')}
              className="px-6 py-3 bg-secondary text-white hover:bg-primary transition-all ease-in-out duration-300 cursor-pointer"
            >
              View all items
            </button>
          </div>
          <img alt="" className="w-1/2" src={assets.organic_fruits} />
        </div>
      </div>
    </div>
  )
}
