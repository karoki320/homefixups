'use client'

import { useState } from 'react'
import { FiSend } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ContactForm() {
  const [name, setName]       = useState('')
  const [email, setEmail]     = useState('')
  const [phone, setPhone]     = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone]       = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // In production you'd call a send-email API route here
    await new Promise(r => setTimeout(r, 1000))
    setDone(true)
    setLoading(false)
    toast.success('Message sent! We\'ll be in touch soon.')
    setName(''); setEmail(''); setPhone(''); setSubject(''); setMessage('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Name *</label>
          <input value={name} onChange={e => setName(e.target.value)} required className="input w-full" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
          <input value={phone} onChange={e => setPhone(e.target.value)} className="input w-full" placeholder="07XX XXX XXX" />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email *</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="input w-full" placeholder="your@email.com" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
        <select value={subject} onChange={e => setSubject(e.target.value)} className="input w-full">
          <option value="">Select a subject</option>
          <option value="product">Product Enquiry</option>
          <option value="order">Order Support</option>
          <option value="delivery">Delivery Question</option>
          <option value="return">Returns & Refunds</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
        <textarea value={message} onChange={e => setMessage(e.target.value)} required rows={5}
          className="input w-full resize-none" placeholder="How can we help you?" />
      </div>
      <button type="submit" disabled={loading}
        className="btn-primary w-full py-3.5 text-base disabled:opacity-60 flex items-center justify-center gap-2">
        {loading ? 'Sending...' : <><FiSend className="w-4 h-4" /> Send Message</>}
      </button>
      {done && (
        <p className="text-sm text-green text-center">✓ Message sent! We'll reply within 24 hours.</p>
      )}
    </form>
  )
}
