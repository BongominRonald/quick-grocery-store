import { useState } from 'react'
import { toast } from 'react-toastify'
import { Mail } from 'lucide-react'
import { assets } from '../assets/assets.js'

export default function NewsLetter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    toast.success('Subscribed to our newsletter')
    setEmail('')
  }

  return (
    <div className="bg-[#FFF4DF] py-12 rounded-md">
      <div className="flex flex-col md:flex-row items-center justify-center gap-6 p-6">
        <div>
          <img alt="" className="w-full md:w-1/2" src={assets.organic_fruits} />
        </div>
        <div className="flex flex-col items-center text-center gap-3">
          <h1 className="text-3xl font-bold">Signup our NewLetter</h1>
          <p className="text-sm">Get an exclusive offers and updations</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex items-center border gap-2 bg-white border-gray-500/30 h-12 max-w-md w-full rounded-full overflow-hidden"
        >
          <input
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full h-full pl-6 outline-none text-sm placeholder-gray-500"
            required
            type="email"
          />
          <button
            type="submit"
            className="bg-secondary active:scale-95 transition w-56 h-10 rounded-full text-sm text-white mr-1 flex items-center justify-center gap-1"
          >
            <Mail className="w-4 h-4" />Subscribe
          </button>
        </form>
      </div>
    </div>
  )
}
