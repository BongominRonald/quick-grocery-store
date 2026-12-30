import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets.js'
import { useStore } from '../context/useStore.js'

export default function Login() {
  const [mode, setMode] = useState('Login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useStore()
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()
    login(email, name || 'Admin')
    navigate('/admin')
  }

  return (
    <div className="py-16 flex justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md border border-gray-300 rounded-2xl p-8 flex flex-col gap-4">
        <h1 className="text-3xl font-bold text-center text-secondary">{mode}</h1>
        {mode === 'Sign Up' && (
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Full Name"
            required
            className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
          />
        )}
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email"
          required
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
        />
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password"
          required
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-secondary"
        />
        <div className="flex justify-between text-sm text-gray-500">
          <span>Forgot your password?</span>
          <button
            type="button"
            onClick={() => setMode((current) => (current === 'Login' ? 'Sign Up' : 'Login'))}
            className="text-primary font-semibold cursor-pointer"
          >
            {mode === 'Login' ? 'Create account' : 'Login here'}
          </button>
        </div>
        <button type="submit" className="py-3 bg-primary text-white rounded-full hover:bg-secondary transition-all duration-300">
          {mode === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
        <div className="flex items-center gap-3 my-1">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-sm text-gray-500">or continue with</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>
        <button
          type="button"
          onClick={() => {
            login('admin@grocery.com', 'Admin')
            navigate('/admin')
          }}
          className="flex items-center justify-center gap-3 border border-gray-300 rounded-full py-3 hover:bg-gray-50"
        >
          <img alt="" className="w-6 h-6" src={assets.profile_pic} />
          Continue with Google
        </button>
      </form>
    </div>
  )
}
