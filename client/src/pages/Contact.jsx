import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import { FaTiktok, FaInstagram } from 'react-icons/fa'

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-hero-gradient py-16 text-center">
        <h1 className="font-display text-4xl font-bold text-white">Contact Us</h1>
        <p className="text-gray-300 mt-2">We're here to help. Reach out anytime.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-brand-navy mb-6">Send a Message</h2>
            <form className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Name</label>
                  <input className="input-field" placeholder="Your full name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Phone</label>
                  <input className="input-field" placeholder="07XX XXX XXX" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
                <input className="input-field" type="email" placeholder="you@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Subject</label>
                <select className="input-field">
                  <option>Product Enquiry</option>
                  <option>Order Support</option>
                  <option>Get a Quote</option>
                  <option>Bulk Orders</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Message</label>
                <textarea className="input-field resize-none" rows={5} placeholder="Tell us how we can help..." />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-6">
            {[
              { icon: FiMapPin, title: 'Physical Store', lines: ['Familia Business Center', 'Mfangano-Luthuli Lane, opposite Sheraton Hotel', 'Shop M2/3, First Floor, Nairobi, Kenya'] },
              { icon: FiPhone, title: 'Call or WhatsApp', lines: ['0707 156 062', '0713 112 407'] },
              { icon: FiMail, title: 'Email', lines: ['info@homefixups.co.ke'] },
              { icon: FiClock, title: 'Business Hours', lines: ['Monday – Saturday: 8:00am – 6:00pm', 'Sunday: Closed'] },
            ].map(({ icon: Icon, title, lines }) => (
              <div key={title} className="card p-5 flex gap-4">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-navy text-sm mb-1">{title}</h3>
                  {lines.map(l => <p key={l} className="text-gray-600 text-sm">{l}</p>)}
                </div>
              </div>
            ))}

            <div className="card p-5">
              <h3 className="font-semibold text-brand-navy text-sm mb-3">Follow Us</h3>
              <div className="flex gap-3">
                <a href="https://tiktok.com/@homefixups_hardware" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-brand-navy text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-navy-dark transition-colors">
                  <FaTiktok /> TikTok
                </a>
                <a href="https://instagram.com/homefixups" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                  <FaInstagram /> Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
