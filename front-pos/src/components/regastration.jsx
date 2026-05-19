
import { Link } from 'react-router-dom'
import wace from '../assets/wace-2.png'
import { useEffect } from 'react'


const Register = ( {token, setToken}) => {
  useEffect(() => {
    if (token){
      localStorage.setItem('token', token)
    }
  })
  return (
    <div className="min-h-screen bg-[#F1F5F9] px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative mx-auto flex w-full max-w-6xl items-center overflow-hidden rounded-[2rem] bg-white shadow-[0_35px_60px_-15px_rgba(22,42,104,0.25)]">
        

        <div className="relative grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center px-8 py-12 lg:px-12">
            <p className="mb-4 inline-flex rounded-full bg-[#547A95]/10 px-4 py-2 text-sm font-semibold text-[#547A95]">
              Get started with Wace POS
            </p>
           {token && <p> you are loggedin : <Link to="/dashboard">Go to Dashboard</Link></p>}
            <h1 className="text-4xl font-bold tracking-tight text-[#102A43] sm:text-5xl">
              Welcome to the modern point of sale experience
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#334E68]">
              Build your store, track customers, and grow sales with a streamlined dashboard designed for fast retail workflows.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="rounded-3xl border border-[#CBD5E1] bg-white/80 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#102A43]">Ready to launch</h3>
                <p className="mt-3 text-sm text-[#627D98]">Start onboarding your store and set up your account in minutes.</p>
              </div>
              <div className="rounded-3xl border border-[#CBD5E1] bg-white/80 p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-[#102A43]">Already registered?</h3>
                <p className="mt-3 text-sm text-[#627D98]">Use the login button to access your dashboard immediately.</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center px-6 py-12 sm:px-12">
            <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/5">
              <h2 className="text-3xl font-semibold text-[#102A43]">Create your account</h2>
              <p className="mt-3 text-sm text-[#627D98]">Quickly start your onboarding and get access to the POS dashboard.</p>

              <div className="mt-8 flex flex-col gap-4">
                <Link
                  to="/onBoard"
                  className="inline-flex w-full justify-center rounded-2xl bg-[#547A95] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#447085]"
                >
                  Get started
                </Link>
                <Link
                  to="/login"
                  className="inline-flex w-full justify-center rounded-2xl border border-[#547A95] px-6 py-4 text-sm font-semibold text-[#547A95] transition hover:bg-[#547A95]/10"
                >
                  Login if you already have an account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register;