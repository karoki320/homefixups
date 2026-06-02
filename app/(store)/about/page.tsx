import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiMapPin, FiPhone, FiMail, FiStar, FiPackage, FiUsers, FiTruck } from 'react-icons/fi'

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

export default function AboutPage() {
  return (
    <div className="bg-obsidian min-h-screen">

      {/* Hero */}
      <section className="relative border-b border-obsidian-border overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, #00c896 0%, transparent 60%)' }} />
        <div className="relative max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-24">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Our Story</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight max-w-2xl">
            Nairobi's Home for Premium Hardware
          </h1>
          <p className="text-gray-luxury mt-6 text-base md:text-lg leading-relaxed max-w-xl">
            Homefixups Hardware is Nairobi's trusted destination for premium bathroom accessories, shower systems, kitchen fixtures, and home hardware — bringing quality products and expert advice to every Kenyan home.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop" className="btn-primary">Shop Now <FiArrowRight className="w-4 h-4" /></Link>
            <Link href="/contact" className="btn-outline">Visit Showroom</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-obsidian-border" style={{ background: '#111111' }}>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: FiPackage, value: '500+', label: 'Products in Stock' },
            { icon: FiUsers,   value: '2,000+', label: 'Happy Customers' },
            { icon: FiStar,    value: '5★',    label: 'Average Rating' },
            { icon: FiTruck,   value: 'Same Day', label: 'Nairobi Delivery' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <div className="w-10 h-10 bg-green/10 border border-green/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-green" />
              </div>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-gray-luxury mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our mission */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Who We Are</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5">Quality Hardware, Expert Advice</h2>
            <div className="space-y-4 text-gray-luxury leading-relaxed text-sm md:text-base">
              <p>
                Located at Familia Business Center in the heart of Nairobi, Homefixups Hardware has been serving homeowners, contractors, and interior designers with premium bathroom and kitchen hardware.
              </p>
              <p>
                We stock a carefully curated range of products — from chrome shower systems and designer taps to toilet suites and kitchen sinks — all sourced from certified manufacturers to ensure lasting quality.
              </p>
              <p>
                Whether you're renovating your bathroom, fitting a new kitchen, or looking for that finishing touch, our knowledgeable team is ready to guide you to the perfect solution.
              </p>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden aspect-square relative" style={{ background: '#1a1a1a' }}>
            <Image src="/images/slide1.png" alt="Homefixups Showroom" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-5 left-5">
              <p className="text-white font-semibold">Our Nairobi Showroom</p>
              <p className="text-green text-xs mt-0.5">Familia Business Center</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-obsidian-border" style={{ background: '#111111' }}>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-20">
          <div className="text-center mb-10">
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">What We Stand For</p>
            <h2 className="font-display text-3xl font-bold text-white">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {[
              { title: 'Genuine Products', desc: 'We stock only certified, authentic products from trusted manufacturers. No counterfeits, ever.' },
              { title: 'Expert Guidance', desc: 'Our team has deep product knowledge and will help you choose the right fixtures for your space and budget.' },
              { title: 'Customer First', desc: 'From browsing to after-sales support, we prioritise your satisfaction at every step.' },
              { title: 'Fair Pricing', desc: 'Premium quality doesn\'t have to mean premium prices. We offer competitive rates across our entire range.' },
              { title: 'Fast Delivery', desc: 'Nairobi deliveries within 1–3 business days. Pick up in-store the same day for in-stock items.' },
              { title: 'Easy Returns', desc: 'Not happy with your purchase? Our 7-day return policy means you can shop with confidence.' },
            ].map(({ title, desc }) => (
              <div key={title} className="rounded-2xl p-5" style={card}>
                <div className="w-2 h-2 rounded-full bg-green mb-3" />
                <h3 className="font-semibold text-white mb-2 text-sm">{title}</h3>
                <p className="text-gray-luxury text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit us */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 py-14 md:py-20">
        <div className="rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-12 items-start" style={card}>
          <div className="flex-1">
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Find Us</p>
            <h2 className="font-display text-2xl font-bold text-white mb-5">Visit Our Showroom</h2>
            <div className="space-y-3 text-sm text-gray-luxury">
              <div className="flex items-start gap-3">
                <FiMapPin className="w-4 h-4 text-green mt-0.5 flex-shrink-0" />
                <span>Familia Business Center, Mfangano-Luthuli Lane,<br />Opposite Sheraton Hotel, Shop M2/3, 1st Floor, Nairobi</span>
              </div>
              <div className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-green flex-shrink-0" />
                <span>0707 156 062 / 0726 395 577</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="w-4 h-4 text-green flex-shrink-0" />
                <span>Homefixupshardware@gmail.com</span>
              </div>
            </div>
            <Link href="/contact" className="btn-primary mt-6 inline-flex">
              Get Directions <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="w-full md:w-64 flex-shrink-0 rounded-xl overflow-hidden" style={{ background: '#111' }}>
            {[
              ['Mon – Fri', '8:00 AM – 6:00 PM'],
              ['Saturday',  '9:00 AM – 5:00 PM'],
              ['Sunday',    '10:00 AM – 3:00 PM'],
            ].map(([day, hrs], i, arr) => (
              <div key={day} className="flex justify-between text-sm px-5 py-3.5" style={{ borderBottom: i < arr.length - 1 ? '1px solid #2a2a2a' : 'none' }}>
                <span className="text-gray-luxury">{day}</span>
                <span className="text-white font-medium">{hrs}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}
