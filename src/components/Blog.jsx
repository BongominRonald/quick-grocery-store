import { useNavigate } from 'react-router-dom'
import { blogs } from '../assets/assets.js'

export default function Blog() {
  const navigate = useNavigate()

  return (
    <div className="py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-center justify-center">
        {blogs.map((blog) => (
          <div key={blog._id} className="">
            <div>
              <img alt="" className="w-full rounded-2xl" src={blog.image} />
            </div>
            <div className="flex items-center my-4">
              <h2 className="max-w-lg text-lg font-medium">{blog.date}</h2>
              <div className="ml-1 w-20 flex border-b border-secondary border-2" />
            </div>
            <h1 className="text-xl font-bold">{blog.title}</h1>
            <p className="text-sm font-normal ">{blog.desc}</p>
            <button
              onClick={() => navigate(`/blog/${blog._id}`)}
              className="bg-secondary text-white px-4 py-2 mt-5 cursor-pointer"
            >
              Read More
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
