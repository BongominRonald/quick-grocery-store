import { Link, useParams } from 'react-router-dom'
import { blogs } from '../assets/assets.js'

export default function BlogDetail() {
  const { id } = useParams()
  const blog = blogs.find((item) => String(item._id) === id)

  if (!blog) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Article not found</h1>
        <Link to="/" className="inline-block mt-5 px-6 py-2 bg-primary text-white rounded-full">
          Go Home
        </Link>
      </div>
    )
  }

  return (
    <div className="py-12 max-w-4xl">
      <div className="flex items-center">
        <h2 className="text-lg font-medium">{blog.date}</h2>
        <div className="ml-1 w-20 flex border-b border-secondary border-2" />
      </div>
      <h1 className="mt-4 text-3xl md:text-4xl font-bold">{blog.title}</h1>
      <img alt="" className="w-full rounded-2xl mt-8" src={blog.image} />
      <p className="mt-8 text-base leading-relaxed text-gray-700">{blog.desc}</p>
      <Link to="/" className="inline-block mt-8 px-8 py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all">
        Back to Home
      </Link>
    </div>
  )
}
