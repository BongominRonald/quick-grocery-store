import { useState } from 'react'
import { toast } from 'react-toastify'
import { Mail, MapPin, Phone } from 'lucide-react'
import { assets } from '../assets/assets.js'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    toast.success('Message sent successfully')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="py-12">
      <div className="flex items-center">
        <h2 className="max-w-lg text-lg font-medium">Get In Touch</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-secondary font-extrabold text-3xl">Contact Us</h1>

      <div className="mt-10 grid md:grid-cols-2 gap-10 items-start">
        <div className="bg-[#155136] rounded-2xl p-8 text-white flex flex-col gap-6">
          <img alt="" className="w-32 h-32" src={assets.logo} />
          <h2 className="text-2xl font-bold">Our Store</h2>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5" />
            <span>54907 Willms Station, Suite 260, Washington, US</span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5" /> +924489879 56342
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5" /> 3Ft7T@example.com
          </div>
          <h2 className="text-2xl font-bold mt-4">Careers at Farm Fresh</h2>
          <p>Send your resume and portfolio to careers@example.com</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Send us a Message</h2>
          <input
            required
            name="name"
            value={form.name}
            onChange={(event) => setForm((c) => ({ ...c, name: event.target.value }))}
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
          />
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={(event) => setForm((c) => ({ ...c, email: event.target.value }))}
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
          />
          <textarea
            required
            rows={6}
            name="message"
            value={form.message}
            onChange={(event) => setForm((c) => ({ ...c, message: event.target.value }))}
            placeholder="Write your message here..."
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
          />
          <button type="submit" className="w-fit px-10 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300">
            SUBMIT
          </button>
        </form>
      </div>
    </div>
  )
}
