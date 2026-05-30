'use client'

export default function NewsletterForm() {
  return (
    <form className="flex gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
      <input type="email" placeholder="Enter your email"
        className="flex-1 px-4 py-3 rounded-lg text-white text-sm focus:outline-none focus:border-green transition-colors"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid #2a2a2a' }} />
      <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
    </form>
  )
}
