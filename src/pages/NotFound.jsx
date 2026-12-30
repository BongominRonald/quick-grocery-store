import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-24 text-center">
      <h1 className="text-6xl font-extrabold text-primary">404</h1>
      <p className="mt-3 text-xl font-semibold text-gray-700">Page not found</p>
      <Link to="/" className="inline-block mt-6 px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all">
        Go Home
      </Link>
    </div>
  )
}
