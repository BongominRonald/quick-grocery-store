import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { assets } from '../assets/assets.js'

const slides = [
  {
    title: 'Premium Online Store for fruits & veggies',
    buttons: [
      { label: 'SHOP NOW', to: '/shop', className: 'bg-primary text-white hover:bg-secondary' },
      { label: '30% OFF MEMBERSHIP', to: '/shop', className: 'bg-secondary text-white hover:bg-primary' },
    ],
    image: assets.hero_img1,
  },
  {
    title: 'Fresh and Organic Groceries Delivered',
    buttons: [
      { label: 'ORDER NOW', to: '/shop', className: 'bg-primary text-white hover:bg-secondary' },
      { label: 'FREE DELIVERY', to: '/shop', className: 'bg-secondary text-white hover:bg-primary' },
    ],
    image: assets.hero_img2,
  },
  {
    title: 'Your Daily Needs at Best Prices',
    buttons: [
      { label: 'START SHOPPING', to: '/shop', className: 'bg-primary text-white hover:bg-secondary' },
      { label: 'SPECIAL DEALS', to: '/shop', className: 'bg-secondary text-white hover:bg-primary' },
    ],
    image: assets.hero_img3,
  },
]

export default function Hero() {
  const navigate = useNavigate()

  return (
    <div className="">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="swiper swiper-horizontal w-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div
              className="bg-[#D8E7C7] h-[800px] bg-cover bg-center flex flex-col md:flex-row items-center justify-center gap-4"
              style={{ backgroundImage: `url(${assets.leef_layer_bg})` }}
            >
              <div className="flex flex-col items-center">
                <img alt="" src={assets.banner} />
                <h1 className="max-w-2xl text-3xl md:text-5xl font-extrabold text-center capitalize">
                  {slide.title}
                </h1>
                <div className="flex gap-5 mt-10">
                  {slide.buttons.map((button) => (
                    <button
                      key={button.label}
                      onClick={() => navigate(button.to)}
                      className={`px-6 md:px-10 py-2 md:py-3 cursor-pointer ${button.className} transition-all ease-in-out duration-300`}
                    >
                      {button.label}
                    </button>
                  ))}
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 0.8, y: 60 }}
                transition={{ duration: 1 }}
                className="mt-10 md:mt-0"
              >
                <img alt="" className="h-[300px] md:h-[600px]" src={slide.image} />
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}
