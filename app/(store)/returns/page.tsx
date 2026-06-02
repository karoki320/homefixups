import Link from 'next/link'
import { FiRefreshCw, FiPackage, FiPhone, FiMail, FiCheckCircle, FiXCircle } from 'react-icons/fi'

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

export default function ReturnsPage() {
  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <div className="border-b border-obsidian-border">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Customer Care</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white">Returns & Refunds</h1>
          <p className="text-gray-luxury mt-4 max-w-xl">We want you to be completely satisfied. If something isn't right, we'll make it right.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16 space-y-8">

        {/* Policy summary */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: FiRefreshCw, title: '7-Day Returns', desc: 'Return unused items within 7 days of delivery' },
            { icon: FiPackage,   title: 'Original Packaging', desc: 'Items must be in original, undamaged packaging' },
            { icon: FiPhone,     title: 'Contact Us First', desc: 'Call us before sending anything back' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl p-5 text-center" style={card}>
              <div className="w-10 h-10 bg-green/10 border border-green/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-green" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
              <p className="text-gray-luxury text-xs">{desc}</p>
            </div>
          ))}
        </div>

        {/* How to return */}
        <div className="rounded-2xl p-6 md:p-8" style={card}>
          <h2 className="font-display text-xl font-bold text-white mb-6">How to Return an Item</h2>
          <div className="space-y-5">
            {[
              { step: 1, title: 'Contact us within 7 days', desc: 'Call 0707 156 062 or email Homefixupshardware@gmail.com within 7 days of receiving your order. Quote your order number.' },
              { step: 2, title: 'Get a return authorisation', desc: 'Our team will confirm whether your item qualifies for a return and give you instructions on where to send it.' },
              { step: 3, title: 'Pack the item securely', desc: 'Repack the item in its original packaging with all accessories, manuals, and tags included.' },
              { step: 4, title: 'Drop off or arrange collection', desc: 'Bring the item to our showroom at Familia Business Center, or we can arrange collection in Nairobi (collection fee may apply).' },
              { step: 5, title: 'Receive your refund', desc: 'Once we inspect and approve the return, your refund is processed within 3–5 business days via M-Pesa.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-green/20 text-green text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{step}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{title}</p>
                  <p className="text-gray-luxury text-sm mt-1 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Eligible vs not */}
        <div className="grid md:grid-cols-2 gap-5">
          <div className="rounded-2xl p-6" style={{ background: '#0a2d1f', border: '1px solid rgba(0,200,150,0.2)' }}>
            <div className="flex items-center gap-2 mb-4">
              <FiCheckCircle className="w-5 h-5 text-green" />
              <h3 className="font-semibold text-white">Eligible for Return</h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-luxury">
              {[
                'Unused items in original packaging',
                'Items with manufacturing defects',
                'Wrong item delivered',
                'Damaged in transit (report within 24 hrs)',
                'Items returned within 7 days of delivery',
              ].map(i => <li key={i} className="flex items-start gap-2"><span className="text-green mt-1">✓</span>{i}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl p-6" style={{ background: '#2d0a0a', border: '1px solid rgba(239,68,68,0.2)' }}>
            <div className="flex items-center gap-2 mb-4">
              <FiXCircle className="w-5 h-5 text-red-400" />
              <h3 className="font-semibold text-white">Not Eligible for Return</h3>
            </div>
            <ul className="space-y-2 text-sm text-gray-luxury">
              {[
                'Installed or used products',
                'Items without original packaging',
                'Returns after 7 days',
                'Custom or made-to-order items',
                'Clearance / sale items (marked final sale)',
                'Damage caused by improper installation',
              ].map(i => <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-1">✗</span>{i}</li>)}
            </ul>
          </div>
        </div>

        {/* Contact */}
        <div className="rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6" style={card}>
          <div>
            <h3 className="font-display text-lg font-bold text-white mb-1">Need help with a return?</h3>
            <p className="text-gray-luxury text-sm">Our team is available Mon–Sat during business hours.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <a href="tel:0707156062" className="btn-primary">
              <FiPhone className="w-4 h-4" /> 0707 156 062
            </a>
            <a href="mailto:Homefixupshardware@gmail.com" className="btn-outline">
              <FiMail className="w-4 h-4" /> Email Us
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}
