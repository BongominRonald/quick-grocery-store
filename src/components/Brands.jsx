import { assets } from '../assets/assets.js'

export default function Brands() {
  return (
    <div className="py-12">
      <div className="flex flex-wrap items-center justify-center gap-5   ">
        {[assets.brand_1, assets.brand_2, assets.brand_3, assets.brand_4, assets.brand_5].map(
          (brand, index) => (
            <img key={index} alt="" className="w-[200px] h-[200px] object-contain" src={brand} />
          ),
        )}
      </div>
    </div>
  )
}
