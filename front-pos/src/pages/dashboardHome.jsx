
import { useNavigate } from 'react-router-dom'
import { DollarSign, TrendingUp, Users2 } from "lucide-react";

const DashBoradHome = () => {
  const navigate = useNavigate()

  return (
    <>
      <div>
        <div className='flex justify-between '>
          <h1 className="text-2xl md:text-4xl text-[#547A95] flex justify-center md:justify-start font-bold mb-4">Dashboard</h1>
          <button className='bg-black w-20 font-bold p-2 rounded-md hover:bg-black/50 text-white'>
            logout
          </button>
        </div>
        <p className="text-base md:text-2xl text-[#2C3947]/80 mb-8 text-center md:text-left">Welcome to your dashboard! Here you can manage your sales, track products, and handle customer management.</p>

        <div className="grid gap-6 md:grid-cols-3">
          <div className='bg-[#547A95]/10 p-6 rounded-2xl flex flex-col items-center gap-4 text-center'>
            <DollarSign className='text-[#547A95]' size={44} />
            <h2 className='font-bold text-[#2C3947]'>Keep track of your revenue</h2>
          </div>
          <div className='bg-[#547A95]/10 p-6 rounded-2xl flex flex-col items-center gap-4 text-center'>
            <TrendingUp className='text-[#547A95]' size={44} />
            <h2 className='font-bold text-[#2C3947]'>Monitor your sales performance</h2>
          </div>
          <div className='bg-[#547A95]/10 p-6 rounded-2xl flex flex-col items-center gap-4 text-center'>
            <Users2 className='text-[#547A95]' size={44} />
            <h2 className='font-bold text-[#2C3947]'>Manage your customers effectively</h2>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between md:gap-0">
          <button
            onClick={() => navigate('/dashboard/bulkEmail')}
            className="w-full rounded-md bg-[#547A95] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#447085] md:w-auto"
          >
            Send promotional emails
          </button>

          <button
            onClick={() => navigate('/dashboard/personalizedEmail')}
            className="w-full rounded-md bg-[#2C3947] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#424f5c] md:w-auto"
          >
            Send personalized emails
          </button>
        </div>
      </div>
    </>
  )
}
export default DashBoradHome;