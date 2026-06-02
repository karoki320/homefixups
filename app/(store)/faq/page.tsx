'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FiChevronDown, FiPhone, FiMail } from 'react-icons/fi'

const faqs = [
  {
    category: 'Orders & Payment',
    items: [
      {
        q: 'How do I place an order?',
        a: 'Browse our shop, add items to your cart, then proceed to checkout. Fill in your delivery details and pay via M-Pesa Paybill 600100, Account 0100007120596. Enter your M-Pesa confirmation code to complete your order.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We currently accept M-Pesa (Paybill 600100, Account 0100007120596). We also accept Visa and Mastercard — contact us directly for card payments.',
      },
      {
        q: 'How long does order confirmation take?',
        a: 'Once you submit your M-Pesa confirmation code, our team verifies payment within 1–2 hours during business hours (Mon–Fri 8am–6pm, Sat 9am–5pm). You will receive a call to arrange delivery.',
      },
      {
        q: 'Can I cancel my order?',
        a: 'You can cancel your order before it is dispatched. Contact us immediately on 0707 156 062 or 0726 395 577. Once dispatched, cancellation is not possible but you may return the item within 7 days.',
      },
    ],
  },
  {
    category: 'Delivery',
    items: [
      {
        q: 'Do you deliver across Kenya?',
        a: 'Yes, we deliver nationwide. Nairobi deliveries are handled within 1–3 business days. Upcountry deliveries via courier take 3–7 business days depending on location.',
      },
      {
        q: 'What are the delivery charges?',
        a: 'Delivery within Nairobi is KSh 500. Orders above KSh 10,000 qualify for free delivery within Nairobi. Upcountry delivery costs vary by location — call us for a quote.',
      },
      {
        q: 'Can I pick up from your showroom?',
        a: 'Yes! Walk-in and pick-up are welcome at our showroom: Familia Business Center, Mfangano-Luthuli Lane, Opposite Sheraton Hotel, Shop M2/3, 1st Floor, Nairobi. Open Mon–Fri 8am–6pm, Sat 9am–5pm, Sun 10am–3pm.',
      },
    ],
  },
  {
    category: 'Products',
    items: [
      {
        q: 'Are your products genuine?',
        a: 'Yes. All products sold at Homefixups Hardware are 100% genuine and sourced from certified manufacturers and distributors. We do not stock counterfeits.',
      },
      {
        q: 'Do products come with a warranty?',
        a: 'Most products carry a manufacturer warranty. The warranty period varies by product — it is listed on the product page or you can ask our team before purchasing.',
      },
      {
        q: 'Can I get installation services?',
        a: 'We can recommend trusted installers in Nairobi. Contact us on 0707 156 062 and we will connect you with a qualified fundi for your fixtures.',
      },
      {
        q: 'What if an item is out of stock?',
        a: 'If an item you want is out of stock, contact us directly. We can give you an estimated restock date or suggest a suitable alternative.',
      },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 7 days of delivery for unused items in their original packaging. Contact us on 0707 156 062 to initiate a return.',
      },
      {
        q: 'How do I get a refund?',
        a: 'Once we receive and inspect the returned item, we process your refund within 3–5 business days via M-Pesa to the number used for payment.',
      },
      {
        q: 'What items cannot be returned?',
        a: 'Items that have been installed, used, or damaged after delivery cannot be returned. Custom orders and clearance items are also non-returnable.',
      },
    ],
  },
]

export default function FAQPage() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero */}
      <div className="border-b border-obsidian-border">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 md:py-16">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3">Help Centre</p>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white">Frequently Asked Questions</h1>
          <p className="text-gray-luxury mt-4 max-w-xl">Everything you need to know about ordering, delivery, and our products.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 md:py-16">
        {faqs.map((section) => (
          <div key={section.category} className="mb-10">
            <h2 className="font-display text-xl font-bold text-white mb-4 pb-3 border-b" style={{ borderColor: '#2a2a2a' }}>
              {section.category}
            </h2>
            <div className="space-y-2">
              {section.items.map((item) => {
                const id = `${section.category}-${item.q}`
                const isOpen = open === id
                return (
                  <div key={id} className="rounded-xl overflow-hidden" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                    <button
                      onClick={() => setOpen(isOpen ? null : id)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left"
                    >
                      <span className="font-medium text-white text-sm md:text-base pr-4">{item.q}</span>
                      <FiChevronDown className={`w-5 h-5 text-green flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-gray-luxury leading-relaxed border-t" style={{ borderColor: '#2a2a2a' }}>
                        <p className="pt-4">{item.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        ))}

        {/* Still need help */}
        <div className="rounded-2xl p-6 md:p-8 text-center mt-8" style={{ background: '#0a2d1f', border: '1px solid rgba(0,200,150,0.2)' }}>
          <h3 className="font-display text-xl font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-gray-luxury text-sm mb-6">Our team is happy to help. Reach out via phone or email.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:0707156062" className="btn-primary">
              <FiPhone className="w-4 h-4" /> Call 0707 156 062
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
