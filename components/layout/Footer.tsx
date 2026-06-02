'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiPhone, FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { FaTiktok, FaInstagram, FaYoutube } from 'react-icons/fa'

const links = {
  'Shop': [
    { label: 'Bathroom Accessories', href: '/shop?category=bathroom' },
    { label: 'Kitchen Sinks',        href: '/shop?category=kitchen' },
    { label: 'Shower Systems',       href: '/shop?category=shower' },
    { label: 'Taps & Mixers',        href: '/shop?category=taps' },
    { label: 'All Products',         href: '/shop' },
  ],
  'Company': [
    { label: 'About Us',  href: '/about' },
    { label: 'Contact',   href: '/contact' },
  ],
  'Support': [
    { label: 'My Account',     href: '/account' },
    { label: 'Returns',        href: '/returns' },
    { label: 'FAQ',            href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms',          href: '/terms' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-obsidian-border">
      {/* Newsletter */}
      <div className="bg-obsidian-light border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div>
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-1.5">Stay Connected</p>
            <h3 className="font-display text-xl md:text-2xl font-bold text-white">Get Exclusive Offers</h3>
            <p className="text-gray-luxury text-sm mt-1">Deals, home improvement tips, and new arrivals.</p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-obsidian-border text-white placeholder-gray-luxury text-sm focus:outline-none focus:border-green transition-colors" />
            <button type="submit" className="btn-primary whitespace-nowrap text-sm">
              Subscribe <FiArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="relative w-9 h-9">
                <Image src="/images/logo.png" alt="Homefixups Hardware" fill className="object-contain" />
              </div>
              <div className="leading-none">
                <span className="font-display font-bold text-white text-lg block">Homefixups</span>
                <span className="text-green text-[9px] font-semibold tracking-[0.2em] uppercase">Hardware</span>
              </div>
            </Link>
            <p className="text-gray-luxury text-sm leading-relaxed mb-5">
              Nairobi's premium destination for bathroom accessories, shower systems, and kitchen fixtures.
            </p>
            <div className="space-y-2.5 text-sm text-gray-luxury">
              <div className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 mt-0.5 text-green flex-shrink-0" />
                <span>Familia Business Center, Mfangano-Luthuli Lane<br />Opposite Sheraton Hotel, Shop M2/3, 1st Floor</span>
              </div>
              <a href="tel:0707156062" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <FiPhone className="w-4 h-4 text-green flex-shrink-0" />
                <span>0707 156 062 / 0726 395 577</span>
              </a>
              <a href="mailto:Homefixupshardware@gmail.com" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <FiMail className="w-4 h-4 text-green flex-shrink-0" />
                <span>Homefixupshardware@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-3 mt-5">
              {[
                { icon: FaTiktok,    href: 'https://tiktok.com/@homefixups_hardware', label: 'TikTok' },
                { icon: FaInstagram, href: 'https://instagram.com/homefixups',        label: 'Instagram' },
                { icon: FaYoutube,   href: '#',                                       label: 'YouTube' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-gray-luxury hover:text-green hover:border-green/40 transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links — hidden on mobile (use bottom nav instead), visible on tablet+ */}
          <div className="hidden md:block">
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.2em]">Shop</h4>
            <ul className="space-y-2.5">
              {links['Shop'].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-luxury text-sm hover:text-green transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:block">
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.2em]">Company</h4>
            <ul className="space-y-2.5">
              {links['Company'].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-luxury text-sm hover:text-green transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden md:block">
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.2em]">Support</h4>
            <ul className="space-y-2.5">
              {links['Support'].map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-luxury text-sm hover:text-green transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile link grid — only shows on small screens */}
        <div className="mt-6 grid grid-cols-3 gap-4 md:hidden border-t pt-6" style={{ borderColor: '#2a2a2a' }}>
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-2">{title}</p>
              <ul className="space-y-1.5">
                {items.map(item => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-gray-luxury text-xs hover:text-green transition-colors leading-tight block">{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-luxury">
          <p>© {new Date().getFullYear()} Homefixups Hardware. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Link href="/privacy" className="hover:text-green transition-colors">Privacy</Link>
            <Link href="/terms"   className="hover:text-green transition-colors">Terms</Link>
            <Link href="/faq"     className="hover:text-green transition-colors">FAQ</Link>
          </div>
          <div className="flex items-center gap-1.5">
            {['M-Pesa', 'Visa', 'Mastercard'].map(m => (
              <span key={m} className="px-2 py-1 bg-white/5 border border-obsidian-border rounded text-gray-luxury text-[10px]">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
