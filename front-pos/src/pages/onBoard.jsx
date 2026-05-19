import { useState } from 'react'
import axios from 'axios'
import toast, { Toaster } from 'react-hot-toast'
import {useNavigate} from 'react-router-dom'
import { backendUrl } from '../App'
const Onboard = () => {
  const [step, setStep] = useState(1)
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    companyName: '',
    numberOfEmployees: '',
    industry: '',
    otp: '',
  })

  

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const goNext = () => setStep((current) => Math.min(current + 1, 3))
  const goBack = () => setStep((current) => Math.max(current - 1, 1))

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (step === 1 ) {
      goNext()
      return
    }
    // step two call registration and send otp to user eamil
    if( step === 2){
      try {
       
          const response = await axios.post(`${backendUrl}/api/user/Register`, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.companyName,
          numberOfEmployees: formData.numberOfEmployees,
          industry: formData.industry,
        })
        if(response.data) {
          toast.success('a confirmation code has been sent to you email')
          goNext()
        } else {
          toast.error('failed to register')
        }

        
      } catch (error) {
        toast.error(error.response?.data?.message || 'Registration failed')
      }
      return
    } 

    if (step === 3) {
      try {
       
          const response = await axios.post(`${backendUrl}/api/user/verifyOtp`, {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.companyName,
          numberOfEmployees: formData.numberOfEmployees,
          industry: formData.industry,
        })
        toast.success(response.data.message || 'you are verifiyed')
        navigate('/dashboard')
        // Optionally navigate to login or dashboard
        // navigete to dashboard after registartion
   
        
        
      } catch (error) {
        toast.error(error.response?.data?.message || 'Registration failed')
      }
    }
      
    
  }
  
  return (
    <div className="min-h-screen bg-[#E8EDF2] flex items-center justify-center px-4 py-10">
      <Toaster />
      <div className="w-full max-w-3xl rounded-[32px] border border-[#2C3947]/10 bg-white shadow-[0_25px_80px_rgba(44,57,71,0.12)] p-8 md:p-10">
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-[#547A95] px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white">
            onboarding
          </span>
          <h1 className="mt-5 text-3xl font-semibold text-[#2C3947] md:text-4xl">
            Welcome to Wace POS
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#556778] md:text-base">
            Complete three quick steps to connect your profile, business details, and confirm your account with OTP.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-3 gap-3 text-center text-sm font-medium">
          {['Profile', 'Business', 'Confirm'].map((label, index) => {
            const current = index + 1
            const isActive = step === current
            return (
              <div
                key={label}
                className={`rounded-full py-2 ${isActive ? 'bg-[#547A95] text-white' : 'bg-[#E8EDF2] text-[#2C3947]'}`}
              >
                {label}
              </div>
            )
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-[#2C3947]">
                  First name
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    type="text"
                    placeholder="John"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-[#2C3947]">
                  Last name
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Doe"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-[#2C3947]">
                  Email address
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-[#2C3947]">
                  Phone number
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    type="tel"
                    placeholder="+1 234 567 890"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="space-y-2 text-sm text-[#2C3947]">
                  Business name
                  <input
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleChange}
                    type="text"
                    placeholder="Acme Traders"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
                <label className="space-y-2 text-sm text-[#2C3947]">
                  Industry
                  <input
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    type="text"
                    placeholder="Retail, Services, Food"
                    className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                  />
                </label>
              </div>
               <label className="space-y-2 text-sm text-[#2C3947]">
                 Number of employees
                 <input
                   name="numberOfEmployees"
                   value={formData.numberOfEmployees}
                   onChange={handleChange}
                   type="number"
                   min="1"
                   placeholder="e.g. 10"
                   className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                 />
               </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="rounded-[28px] border border-[#2C3947]/10 bg-[#F4F7FA] p-6">
                <p className="text-sm font-medium uppercase tracking-[0.18em] text-[#547A95]">
                  Confirmation
                </p>
                <p className="mt-3 text-sm text-[#556778]">
                  Enter the one-time password sent to your email or phone to complete onboarding.
                </p>
              </div>
              <label className="space-y-2 text-sm text-[#2C3947]">
                OTP code
                <input
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  className="w-full rounded-2xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                />
              </label>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="inline-flex items-center justify-center rounded-2xl border border-[#2C3947] bg-white px-6 py-3 text-sm font-semibold text-[#2C3947] transition hover:bg-[#E8EDF2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Back
            </button>
           
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-[#547A95] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2C3947]"
            >
             {step === 1 && 'Next Step'}
             {step === 2 && 'Confirm Registration'}
             {step === 3 && 'Verify & Continue'}

              
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Onboard