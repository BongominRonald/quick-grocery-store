import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { assets } from '../assets/assets.js'

export default function Footer() {
  return (
    <div
      className="py-24 my-12 bg-[#155136]"
      style={{ backgroundImage: `url(${assets.footer_img})` }}
    >
      <div className="flex flex-wrap justify-center items-center gap-10">
        <div className="flex flex-col items-center gap-3">
          <img alt="" className="w-32 h-32" src={assets.logo} />
          <h3 className="text-white max-w-lg text-center px-4">
            Aliquet eget sit amet tellus cras adipiscing enim eu turpis. Hac habitasse platea dictumst quisque.
          </h3>
        </div>

        <div className="flex flex-col gap-3 items-center text-white">
          <h1 className="text-2xl font-semibold">Useful Pages</h1>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="flex flex-col gap-3 items-center text-white">
          <h1 className="text-2xl font-semibold">Help Center</h1>
          <Link to="/">Payments</Link>
          <Link to="/">Shipping</Link>
          <Link to="/">Product returns</Link>
          <Link to="/checkout">CheckOut</Link>
        </div>

        <div className="flex flex-col gap-3 items-center text-white">
          <h1 className="text-2xl font-semibold">Contacts</h1>
          <div className="flex items-center gap-2">
            <Mail /> 3Ft7T@example.com
          </div>
          <div className="flex items-center gap-2">
            <Phone /> +924489879 56342
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg> farmfreshgroceries
          </div>
          <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook" aria-hidden="true">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg> farmfreshgroceries
          </div>
        </div>

        <div className="flex flex-col gap-3 items-center text-white">
          <h1 className="text-2xl font-semibold">Download App</h1>
          <div className="flex items-center gap-2">
            <img alt="" src={assets.app_store} />
          </div>
          <div className="flex items-center gap-2">
            <img alt="" src={assets.play_store} />
          </div>
        </div>
      </div>
    </div>
  )
}
