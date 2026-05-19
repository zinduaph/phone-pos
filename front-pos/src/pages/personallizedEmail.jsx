
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Personolized = () => {
  const navigate = useNavigate()
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [selectedIds, setSelectedIds] = useState([])
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const customers = [
    {
      id: 1,
      name: 'Lucas Smith',
      email: 'lucas@gmail.com',
      purchases: 'iPhone 14 Pro Max',
      lastPurchase: '2026-02-12'
    },
    {
      id: 2,
      name: 'Mary Jane',
      email: 'mary@gmail.com',
      purchases: 'MacBook Pro 16-inch, Sony Headphones',
      lastPurchase: '2026-02-08'
    },
    {
      id: 3,
      name: 'John Kibe',
      email: 'kibet@gmail.com',
      purchases: 'iPad Pro 12.9-inch, Samsung S25 Ultra',
      lastPurchase: '2026-03-01'
    },
    {
      id: 4,
      name: 'Wicklif Onyango',
      email: 'onyango@gmail.com',
      purchases: 'Samsung Monitor 15"',
      lastPurchase: '2026-03-04'
    },
    {
      id: 5,
      name: 'Jane Njoki',
      email: 'njoki@gmail.com',
      purchases: 'Samsung A35',
      lastPurchase: '2026-03-04'
    }
  ]

  const selectedCustomers = useMemo(
    () => customers.filter((customer) => selectedIds.includes(customer.id)),
    [selectedIds]
  )

  const toggleSelection = (id) => {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    )
  }

  const selectAll = () => {
    setSelectedIds(customers.map((customer) => customer.id))
  }

  const clearSelection = () => {
    setSelectedIds([])
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setStatus('')

    if (!selectedIds.length) {
      setError('Please select at least one customer to send the email to.')
      return
    }

    if (!subject.trim() || !message.trim()) {
      setError('Please add both a subject and message for the personalized email.')
      return
    }

    setStatus('Sending personalized emails...')
    await new Promise((resolve) => setTimeout(resolve, 800))
    setStatus(`Email sent to ${selectedCustomers.length} customer${selectedCustomers.length > 1 ? 's' : ''}.`)
    setSubject('')
    setMessage('')
  }

  return (
    <div className="min-h-screen bg-[#E8EDF2] px-4 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-[#2C3947]/10 bg-white p-6 shadow-[0_25px_70px_rgba(44,57,71,0.12)] md:p-10">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#547A95]">Personalized emails</p>
            <h1 className="mt-3 text-3xl font-semibold text-[#2C3947] md:text-4xl">Choose customers and send a tailored email</h1>
          </div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-full rounded-2xl bg-[#547A95] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#447085] md:w-auto"
          >
            Back to dashboard
          </button>
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <section className="space-y-6 rounded-[28px] border border-[#2C3947]/10 bg-[#F7F9FB] p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#2C3947]">Select customers</h2>
                <p className="mt-2 text-sm text-[#556778]">Pick the customers you want to send a personalized message to.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={selectAll}
                  className="rounded-2xl border border-[#547A95] bg-white px-4 py-2 text-sm font-semibold text-[#547A95] transition hover:bg-[#547A95]/10"
                >
                  Select all
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  className="rounded-2xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-semibold text-[#334E68] transition hover:bg-[#F1F5F9]"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-[#CBD5E1] bg-white">
              {customers.map((customer) => {
                const active = selectedIds.includes(customer.id)
                return (
                  <button
                    key={customer.id}
                    type="button"
                    onClick={() => toggleSelection(customer.id)}
                    className={`flex w-full items-center justify-between border-b border-[#E2E8F0] px-5 py-4 text-left transition ${
                      active ? 'bg-[#EEF7FF]' : 'hover:bg-[#F8FAFC]'
                    }`}
                  >
                    <div>
                      <p className="font-semibold text-[#1F2937]">{customer.name}</p>
                      <p className="text-sm text-[#64748B]">{customer.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-[#334E68]">{customer.purchases}</span>
                      <span className={`h-4 w-4 rounded-full border ${active ? 'border-[#547A95] bg-[#547A95]' : 'border-[#CBD5E1] bg-white'}`} />
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="space-y-6 rounded-[28px] border border-[#2C3947]/10 bg-[#F7F9FB] p-6">
            <div>
              <p className="text-sm text-[#556778]">Selected customers</p>
              <h3 className="mt-2 text-2xl font-semibold text-[#2C3947]">{selectedCustomers.length} selected</h3>
            </div>

            <div className="space-y-3 rounded-[24px] border border-[#CBD5E1] bg-white p-5">
              {selectedCustomers.length ? (
                selectedCustomers.map((customer) => (
                  <div key={customer.id} className="rounded-2xl bg-[#F8FAFC] px-4 py-3 text-sm text-[#334E68]">
                    <p className="font-semibold text-[#1F2937]">{customer.name}</p>
                    <p>{customer.email}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-[#64748B]">Choose customers from the list to personalize your message.</p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-[#334E68]">Email subject</label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Special offer just for you"
                  className="mt-3 w-full rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 text-sm text-[#1F2937] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#334E68]">Personalized message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows="8"
                  placeholder="Hi there, we have picked a special deal for you based on your recent purchases..."
                  className="mt-3 w-full rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 text-sm text-[#1F2937] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full justify-center rounded-2xl bg-[#547A95] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#447085]"
              >
                Send personalized email
              </button>

              {(error || status) && (
                <div className={`rounded-2xl px-4 py-3 text-sm ${error ? 'bg-[#FFE6E6] text-[#B00020]' : 'bg-[#E6F4FF] text-[#055160]'}`}>
                  {error || status}
                </div>
              )}
            </form>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Personolized;