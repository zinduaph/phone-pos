import { useState } from 'react'
import { backendUrl } from '../App'
import toast, { Toaster } from 'react-hot-toast'
import { Check } from 'lucide-react'
import axios from 'axios'
const Sale = () => {
  const [saleData, setSaleData] = useState({
    productName: '',
    price: '',
    quantity: '',
    email: '',
    phoneNumber: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setSaleData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    // here we are sending the sale data to the backend to process the sale and handle the M-pesa transaction
    try {
      const response = await axios.post(
        `${backendUrl}/api/sale/sell`,
        saleData,
        { headers: { 'Content-Type': 'application/json' } }
      );
      console.log(response);
      if(response.data.success) {
        setSaleData({
          productName: '',
          price: '',
          quantity:'',
          email: '',
          phoneNumber: '',
        })
        toast.success('check your phone for an mpesa prompt')
      } else {
        toast.error(response.data.message || 'sale failed')
      }
    } catch (error) {
      toast.error('An error occurred while processing the sale.')
    }
  }

  return (
    <div className="min-h-screen bg-[#E8EDF2] px-4 py-10">
      <div className="mx-auto w-full max-w-4xl rounded-[32px] border border-[#2C3947]/10 bg-white p-8 shadow-[0_25px_70px_rgba(44,57,71,0.12)]">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Sale terminal</p>
          <h1 className="mt-3 text-3xl font-semibold text-[#2C3947]">Create a new sale</h1>
          <p className="mt-2 text-sm text-[#556778]">Enter product details and buyer information below to complete the sale.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Product name
              <select
                name="productName"
                value={saleData.productName}
                onChange={handleChange}
                className="w-full rounded-3xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              >
                <option value="">Select a product</option>
                <option value="phone-case">Phone Case</option>
                <option value="charger">Charger</option>
                <option value="screen-protector">Screen Protector</option>
                <option value="tablet">Tablet</option>
              </select>
            </label>

            
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Amount
              <input
                type="number"
                name="price"
                value={saleData.price}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full rounded-3xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Quantity
              <input
                type="number"
                name="quantity"
                value={saleData.quantity}
                onChange={handleChange}
                placeholder="1"
                min="1"
                className="w-full rounded-3xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              />
            </label>

            <label className="space-y-2 text-sm font-medium text-[#2C3947]">
              Buyer phone
              <input
                type="tel"
                name="phoneNumber"
                value={saleData.phoneNumber}
                onChange={handleChange}
                placeholder="+1 234 567 890"
                className="w-full rounded-3xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
              />
            </label>
          </div>

          <label className="space-y-2 text-sm font-medium text-[#2C3947]">
            Buyer email
            <input
              type="email"
              name="email"
              value={saleData.email}
              onChange={handleChange}
              placeholder="buyer@example.com"
              className="w-full rounded-3xl border border-[#2C3947]/20 bg-[#E8EDF2] px-4 py-3 text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
            />
          </label>

          <div className="flex flex-col mt-2 gap-4 sm:flex-row sm:justify-end">
            <button
              type="submit"
              className="inline-flex justify-center rounded-2xl bg-[#547A95] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2C3947]"
            >
              Submit Sale
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Sale;