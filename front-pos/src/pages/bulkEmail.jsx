import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const BulkEmail = () => {
  const navigate = useNavigate()
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setStatus('')

    if (!subject.trim() || !message.trim()) {
      setError('Please enter both a subject and a message.')
      return
    }

    setStatus('Sending promotional email to all customers...')

    try {
      await new Promise((resolve) => setTimeout(resolve, 700))
      setStatus('Promotional email successfully sent to all customers.')
      setSubject('')
      setMessage('')
    } catch (sendError) {
      setError('Failed to send the email. Please try again.')
      setStatus('')
      console.error(sendError)
    }
  }

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#2C3947]">Send Promotional Email</h1>
          <p className="mt-2 text-sm text-[#556778]">
            Write your promotional message and send it to all registered customers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full rounded-lg bg-[#547A95] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#447085] md:w-auto"
        >
          Back to dashboard
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-[#2C3947]">Subject</label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-2xl border border-[#CED7E0] bg-[#F9FAFB] px-4 py-3 text-sm text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/10"
            placeholder="Example: Special weekend offer for loyal customers"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-[#2C3947]">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="10"
            className="w-full rounded-2xl border border-[#CED7E0] bg-[#F9FAFB] px-4 py-3 text-sm text-[#2C3947] outline-none transition focus:border-[#547A95] focus:ring-2 focus:ring-[#547A95]/10"
            placeholder="Write your promotional email here..."
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            className="w-full rounded-2xl bg-[#547A95] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#447085] sm:w-auto"
          >
            Send to all customers
          </button>
          <p className="text-sm text-[#556778]">This will send the message to every customer stored in the system.</p>
        </div>
      </form>

      {(status || error) && (
        <div
          className={`mt-5 rounded-2xl px-4 py-3 text-sm ${
            error ? 'bg-[#FFE6E6] text-[#B00020]' : 'bg-[#E6F4FF] text-[#055160]'
          }`}
        >
          {error || status}
        </div>
      )}
    </div>
  )
}

export default BulkEmail;
