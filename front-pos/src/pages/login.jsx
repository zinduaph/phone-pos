import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import wace from '../assets/wace-2.png'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('')
   const navigate = useNavigate()
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const response = await fetch(`${backendUrl}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('token', data.token)
        navigate('/dashboard')
        toast.success('login successful')
      } else {
        toast.error(data.message || 'login failed')
      }

      setStatus('Signing in...')

      setTimeout(() => {
        setStatus('Welcome back! Redirecting...')
      }, 700)
    } catch (error) {
      toast.error('An error occurred during login')
    }
  }

  return (
    <div className="min-h-screen bg-[#F7FAFC] px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        

        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center bg-gradient-to-br from-[#547A95]/90 via-[#2C3947]/90 to-[#2C3947]/80 px-8 py-12 text-white sm:px-12">
            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Welcome back</h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base text-[#E3EFF6]">
              Sign in to manage your sales, customers, and promotional campaigns from one place.
            </p>
            <div className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-6 shadow-lg shadow-slate-900/10">
              <p className="text-sm text-[#D2E8F4]">Need a new account?</p>
              <Link to="/" className="mt-3 inline-flex rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/20">
                Create new account
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center px-6 py-10 sm:px-12">
            <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5">
              <h3 className="text-2xl font-semibold text-[#1F3340]">Login to your account</h3>
              <p className="mt-2 text-sm text-[#556778]">Enter your credentials to continue.</p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#344055]">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="mt-3 w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1F3340] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-[#344055]">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="mt-3 w-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#1F3340] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-[#547A95] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#447085]"
                >
                  Login
                </button>
              </form>

              {status && (
                <div className="mt-5 rounded-2xl bg-[#E6F4FF] px-4 py-3 text-sm text-[#055160]">
                  {status}
                </div>
              )}

              <div className="mt-6 text-center text-sm text-[#556778]">
                <span>Don&apos;t have an account?</span>{' '}
                <Link to="/" className="font-semibold text-[#547A95] hover:text-[#3b6c82]">
                  Register now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login;
