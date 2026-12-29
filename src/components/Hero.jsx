import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { heroSlides } from '../data/catalog.js'
import ProductVisual from './ProductVisual.jsx'

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="rounded-3xl shadow-lg"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`grid items-center gap-8 bg-gradient-to-r ${slide.gradient} px-7 py-12 text-white sm:px-12 md:grid-cols-2 md:py-16`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
                  {slide.eyebrow}
                </span>
                <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
                  {slide.title}
                </h1>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                  {slide.description}
                </p>
                <Link
                  to={slide.to}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-800 shadow-md transition hover:bg-brand-50"
                >
                  {slide.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <div className="hidden justify-center md:flex">
                <ProductVisual
                  icon={slide.icon}
                  tint="from-white/25 to-white/5"
                  className="h-64 w-64 rounded-full border border-white/25 shadow-2xl backdrop-blur-sm [&_svg]:h-28 [&_svg]:w-28 [&_svg]:text-white"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
