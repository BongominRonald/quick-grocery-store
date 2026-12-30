import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import { categories } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'

const colors = [
  'bg-red-300',
  'bg-green-300',
  'bg-blue-300',
  'bg-cyan-300',
  'bg-purple-300',
  'bg-pink-300',
  'bg-orange-300',
  'bg-teal-300',
]

export default function Category() {
  const navigate = useNavigate()
  const { setSelectedCategory } = useStore()

  const handleSelect = (name) => {
    setSelectedCategory(name)
    navigate('/shop')
  }

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Category</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h2 className="mt-4 text-secondary font-extrabold text-3xl">Shop By Collection</h2>
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        slidesPerView={2}
        spaceBetween={10}
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 16 },
          1024: { slidesPerView: 5, spaceBetween: 12 },
          1280: { slidesPerView: 6, spaceBetween: 0 },
        }}
        className="swiper swiper-horizontal w-full my-5 swiper-backface-hidden"
      >
        {categories.map((category, index) => (
          <SwiperSlide key={category._id}>
            <div
              onClick={() => handleSelect(category.name)}
              className={`w-[130px] md:w-[150px] h-[170px]  rounded-md ${colors[index % colors.length]} flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all duration-300`}
            >
              <img alt="" className="w-32 h-32" src={category.image} />
              <h3 className="text-lg font-semibold text-gray-800">{category.name}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
