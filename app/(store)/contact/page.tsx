import { FiPhone, FiMail, FiMapPin, FiClock, FiMessageCircle } from 'react-icons/fi'
import { FaTiktok, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import ContactForm from '@/components/store/ContactForm'

export const metadata = {
  title: 'Contact Us | Homefixups Hardware',
  description: 'Get in touch with Homefixups Hardware. Visit our showroom in Nairobi or contact us via phone, email or WhatsApp.',
}

const INFO = [
  {
    icon: FiMapPin,
    title: 'Showroom',
    lines: ['Familia Business Center', 'Mfangano-Luthuli Lane', 'Opposite Sheraton Hotel', 'Shop M2/3, 1st Floor, Nairobi'],
  },
  {
    icon: FiPhone,
    title: 'Phone / WhatsApp',
    lines: ['0707 156 062', '0726 395 577'],
  },
  {
    icon: FiMail,
    title: 'Email',
    lines: ['Homefixupshardware@gmail.com'],
  },
  {
    icon: FiClock,
    title: 'Business Hours',
    lines: ['Monday – Saturday: 8:00 AM – 6:00 PM', 'Sunday: Closed'],
  },
]

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-16">
        <p className="text-green text-sm font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
        <h1 className="section-title mb-4">Contact Us</h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Have a question about our products? Need help with an order? We'd love to hear from you. Visit our Nairobi showroom or reach out anytime.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Info */}
        <div>
          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            {INFO.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="card p-5">
                <div className="w-10 h-10 bg-green/10 rounded-xl flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-green" />
                </div>
                <p className="font-semibold text-navy text-sm mb-2">{title}</p>
                {lines.map(l => <p key={l} className="text-sm text-gray-500">{l}</p>)}
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="card p-5">
            <p className="font-semibold text-navy text-sm mb-3">Follow Us</p>
            <div className="flex gap-3">
              {[
                { icon: FaTiktok,   href: 'https://tiktok.com/@homefixups_hardware', label: 'TikTok',    color: 'hover:bg-black' },
                { icon: FaInstagram,href: 'https://instagram.com/homefixups',        label: 'Instagram', color: 'hover:bg-pink-600' },
                { icon: FaWhatsapp, href: 'https://wa.me/254707156062',             label: 'WhatsApp',  color: 'hover:bg-green-600' },
              ].map(({ icon: Icon, href, label, color }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer"
                  className={`flex items-center gap-2 px-4 py-2.5 bg-gray-100 ${color} hover:text-white rounded-lg text-sm font-medium text-gray-700 transition-colors`}>
                  <Icon className="w-4 h-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mt-6 rounded-2xl overflow-hidden h-56 bg-gray-100 flex items-center justify-center border border-gray-200">
            <div className="text-center">
              <FiMapPin className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-400">Familia Business Center, Nairobi</p>
              <a href="https://maps.google.com/?q=Familia+Business+Center+Nairobi" target="_blank" rel="noreferrer"
                className="text-xs text-green hover:underline mt-1 block">
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          <div className="card p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green/10 rounded-xl flex items-center justify-center">
                <FiMessageCircle className="w-5 h-5 text-green" />
              </div>
              <div>
                <h2 className="font-semibold text-navy">Send us a Message</h2>
                <p className="text-xs text-gray-400">We reply within 24 hours</p>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}

  )
}
