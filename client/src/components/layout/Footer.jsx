import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { FaTiktok, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'

const footerLinks = {
  'Products': [
    { label: 'Bathroom Accessories', path: '/products?category=bathroom' },
    { label: 'Kitchen Sinks', path: '/products?category=kitchen' },
    { label: 'Shower Systems', path: '/products?category=shower' },
    { label: 'Taps & Mixers', path: '/products?category=taps' },
    { label: 'Toilets & Bidets', path: '/products?category=toilets' },
  ],
  'Company': [
    { label: 'About Us', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' },
    { label: 'Careers', path: '/careers' },
  ],
  'Customer Care': [
    { label: 'My Account', path: '/account' },
    { label: 'Track Order', path: '/account' },
    { label: 'Returns Policy', path: '/returns' },
    { label: 'FAQ', path: '/faq' },
  ],
}

const socials = [
  { icon: FaTiktok, href: 'https://tiktok.com/@homefixups_hardware', label: 'TikTok' },
  { icon: FaInstagram, href: 'https://instagram.com/homefixups', label: 'Instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: FaTwitter, href: '#', label: 'X / Twitter' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white">
      {/* Newsletter */}
      <div className="bg-brand-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">Get Exclusive Offers</h3>
              <p className="text-gray-300 text-sm mt-1">Subscribe for deals, home improvement tips, and new arrivals.</p>
            </div>
            <form className="flex gap-2 w-full max-w-md" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-brand-green transition-colors"
              />
              <button type="submit" className="btn-primary flex items-center gap-2 whitespace-nowrap">
                Subscribe <FiArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">H</span>
              </div>
              <div>
                <span className="font-display font-bold text-white text-xl leading-none block">Homefixups</span>
                <span className="text-brand-green text-xs font-semibold tracking-wider uppercase">Hardware</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Nairobi's premium destination for bathroom accessories, shower systems, and kitchen fixtures. Transforming homes with quality hardware since 2018.
            </p>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <FiMapPin className="w-4 h-4 mt-0.5 text-brand-green flex-shrink-0" />
                <span>Familia Business Center, Mfangano-Luthuli Lane<br />Opposite Sheraton Hotel, Shop M2/3, 1st Floor, Nairobi</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="w-4 h-4 text-brand-green" />
                <span>0707 156 062 / 0713 112 407</span>
              </div>
              <div className="flex items-center gap-2">
                <FiMail className="w-4 h-4 text-brand-green" />
                <span>info@homefixups.co.ke</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-white/10 hover:bg-brand-green rounded-lg flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-gray-400 text-sm hover:text-brand-green transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Homefixups Hardware. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600">Pay with:</span>
            <span className="badge bg-white/10 text-gray-300">M-Pesa</span>
            <span className="badge bg-white/10 text-gray-300">Visa</span>
            <span className="badge bg-white/10 text-gray-300">Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
