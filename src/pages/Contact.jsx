import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <p className="text-xs font-bold uppercase tracking-widest text-brand-600">We Are Here to Help</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink sm:text-4xl">Contact Us</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-4">
          {[
            { icon: MapPin, title: 'Visit Our Store', lines: ['24 Green Market Rd', 'Fresh City, FC 10200'] },
            { icon: Phone, title: 'Call Us', lines: ['+1 (800) 555-0199', 'Mon - Sun, 7am - 10pm'] },
            { icon: Mail, title: 'Email Us', lines: ['hello@quickgrocery.com', 'We reply within 24 hours'] },
          ].map(({ icon: Icon, title, lines }) => (
            <div key={title} className="flex gap-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-bold text-ink">{title}</h2>
                {lines.map((line) => (
                  <p key={line} className="mt-1 text-sm text-slate-500">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm lg:col-span-2"
        >
          <h2 className="text-lg font-extrabold text-ink">Send a Message</h2>
          {sent && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">
              <CheckCircle2 className="h-4 w-4" /> Thanks! Your message has been received.
            </div>
          )}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-slate-700">
              Your Name
              <input
                required
                value={form.name}
                onChange={(event) => setForm((c) => ({ ...c, name: event.target.value }))}
                placeholder="Jane Doe"
                className="mt-1.5 w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-normal outline-none focus:border-brand-500 focus:bg-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Email Address
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) => setForm((c) => ({ ...c, email: event.target.value }))}
                placeholder="jane@example.com"
                className="mt-1.5 w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-normal outline-none focus:border-brand-500 focus:bg-white"
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
              Message
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(event) => setForm((c) => ({ ...c, message: event.target.value }))}
                placeholder="Tell us how we can help..."
                className="mt-1.5 w-full rounded-xl border border-brand-100 bg-cream px-4 py-2.5 text-sm font-normal outline-none focus:border-brand-500 focus:bg-white"
              />
            </label>
          </div>
          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-700"
          >
            <Send className="h-4 w-4" /> Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
