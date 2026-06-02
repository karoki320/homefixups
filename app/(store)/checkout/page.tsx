'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { FiLock, FiSmartphone, FiCheckCircle, FiCopy, FiCheck, FiPhone } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { createClient } from '@/lib/supabase/client'
import { formatPrice, generateOrderNumber } from '@/lib/utils'
import toast from 'react-hot-toast'

type Step = 'details' | 'payment' | 'success'

const MPESA_PAYBILL = '600100'
const MPESA_ACCOUNT = '0100007120596'

const card   = { background: '#1a1a1a', border: '1px solid #2a2a2a' }
const label  = 'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5'
const border = { borderColor: '#2a2a2a' }

function CopyBtn({ value, label: lbl }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(value)
    setCopied(true)
    toast.success(`${lbl} copied!`)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <button onClick={copy} type="button"
      className={`ml-2 inline-flex items-center gap-1 text-xs px-2 py-1 rounded-lg border transition-colors ${
        copied ? 'border-green/40 text-green bg-green/10' : 'border-white/20 text-gray-luxury hover:border-green hover:text-green'
      }`}>
      {copied ? <><FiCheck className="w-3 h-3" /> Copied</> : <><FiCopy className="w-3 h-3" /> Copy</>}
    </button>
  )
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart()
  const router = useRouter()
  const [step, setStep]     = useState<Step>('details')
  const [loading, setLoading] = useState(false)
  const [orderNum, setOrderNum] = useState('')

  const [name, setName]     = useState('')
  const [phone, setPhone]   = useState('')
  const [email, setEmail]   = useState('')
  const [address, setAddress] = useState('')
  const [city, setCity]     = useState('Nairobi')
  const [notes, setNotes]   = useState('')
  const [mpesaCode, setMpesaCode] = useState('')

  const shipping = subtotal >= 10000 ? 0 : 500
  const total    = subtotal + shipping

  useEffect(() => {
    if (items.length === 0 && step !== 'success') router.push('/cart')
  }, [items, step, router])

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        const { data: p } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
        if (p) { setName(p.name ?? ''); setPhone(p.phone ?? '') }
        setEmail(data.user.email ?? '')
      }
    })
  }, [])

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !phone || !address) return toast.error('Please fill all required fields')
    setStep('payment')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleConfirmPayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!mpesaCode.trim()) return toast.error('Enter your M-Pesa confirmation code')
    if (mpesaCode.trim().length < 8) return toast.error('M-Pesa codes are at least 8 characters (e.g. RBC5XXXXXX)')
    setLoading(true)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      const num = generateOrderNumber()
      setOrderNum(num)
      const { data: order, error: orderErr } = await supabase.from('orders').insert({
        user_id:          user?.id ?? null,
        order_number:     num,
        status:           'pending',
        payment_status:   'pending',
        payment_method:   'mpesa',
        subtotal, shipping_fee: shipping, total,
        mpesa_ref:        mpesaCode.trim().toUpperCase(),
        shipping_address: { name, phone, address, city },
        notes: notes || null,
      }).select().single()
      if (orderErr || !order) throw new Error(orderErr?.message ?? 'Failed to place order')
      await supabase.from('order_items').insert(
        items.map(i => ({
          order_id: order.id, product_id: i.product.id,
          product_name: i.product.name, product_sku: i.product.sku ?? null,
          quantity: i.quantity, unit_price: i.product.price,
          total_price: i.product.price * i.quantity,
        }))
      )
      clearCart()
      setStep('success')
    } catch (err: any) {
      toast.error(err.message ?? 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── SUCCESS ──────────────────────────────────────────────────────────────
  if (step === 'success') {
    return (
      <div className="bg-obsidian min-h-screen flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg text-center">
          <div className="w-20 h-20 bg-green/10 border border-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiCheckCircle className="w-10 h-10 text-green" />
          </div>
          <h2 className="font-display text-3xl font-bold text-white mb-2">Order Placed!</h2>
          <p className="text-gray-luxury mb-1">Thank you, {name.split(' ')[0]}!</p>
          <p className="text-sm text-gray-luxury mb-8">
            Order: <span className="font-mono font-bold text-white">{orderNum}</span>
          </p>
          <div className="rounded-2xl p-6 text-left mb-8 space-y-3" style={card}>
            <p className="font-semibold text-white text-sm mb-2">What happens next?</p>
            {[
              `Our team will verify your M-Pesa payment (usually within 1–2 hours during business hours).`,
              `Once confirmed, we'll call you at ${phone} to arrange delivery.`,
              `You can track your order status from your account page.`,
            ].map((t, i) => (
              <div key={i} className="flex gap-3 text-sm text-gray-luxury">
                <span className="w-6 h-6 rounded-full bg-green/20 text-green text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                {t}
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <a href="/account" className="flex-1 btn-outline text-center py-3">My Orders</a>
            <a href="/shop"    className="flex-1 btn-primary text-center py-3">Continue Shopping</a>
          </div>
        </div>
      </div>
    )
  }

  // ── LAYOUT ───────────────────────────────────────────────────────────────
  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-2">Secure Checkout</p>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Checkout</h1>
        </div>

        {/* Steps */}
        <div className="flex items-center gap-3 mb-8">
          {(['details', 'payment'] as Step[]).map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                (s === 'details' && (step === 'details' || step === 'payment')) || (s === 'payment' && step === 'payment')
                  ? 'bg-green text-obsidian' : 'bg-white/10 text-gray-luxury'
              }`}>{i + 1}</div>
              <span className={`text-sm font-medium capitalize ${step === s ? 'text-white' : 'text-gray-luxury'}`}>{s}</span>
              {i < 1 && <div className="w-8 md:w-12 h-px bg-white/10" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-5 md:gap-8">
          <div className="lg:col-span-2">

            {/* ── Step 1: Delivery details ─────────────────────────────── */}
            {step === 'details' && (
              <form onSubmit={handleDetailsSubmit} className="rounded-2xl p-5 md:p-6 space-y-4" style={card}>
                <h2 className="font-semibold text-white text-lg">Delivery Details</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={label}>Full Name *</label>
                    <input value={name} onChange={e => setName(e.target.value)} required className="input w-full" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className={label}>Phone *</label>
                    <input value={phone} onChange={e => setPhone(e.target.value)} required className="input w-full" placeholder="0712 345 678" />
                  </div>
                </div>
                <div>
                  <label className={label}>Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input w-full" placeholder="john@example.com" />
                </div>
                <div>
                  <label className={label}>Delivery Address *</label>
                  <input value={address} onChange={e => setAddress(e.target.value)} required className="input w-full" placeholder="Street, Estate, Building name" />
                </div>
                <div>
                  <label className={label}>City</label>
                  <input value={city} onChange={e => setCity(e.target.value)} className="input w-full" />
                </div>
                <div>
                  <label className={label}>Order Notes (optional)</label>
                  <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} className="input w-full resize-none" placeholder="Special instructions, landmark, etc." />
                </div>
                <button type="submit" className="btn-primary w-full py-4 text-base mt-2">
                  Continue to Payment →
                </button>
              </form>
            )}

            {/* ── Step 2: M-Pesa payment ───────────────────────────────── */}
            {step === 'payment' && (
              <div className="space-y-4">
                {/* Payment card */}
                <div className="rounded-2xl overflow-hidden" style={card}>
                  {/* Header */}
                  <div className="flex items-center gap-3 p-5 border-b" style={border}>
                    <div className="w-10 h-10 bg-green/10 border border-green/20 rounded-xl flex items-center justify-center">
                      <FiSmartphone className="w-5 h-5 text-green" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Pay via M-Pesa Paybill</p>
                      <p className="text-xs text-gray-luxury">Send money, then paste your confirmation code below</p>
                    </div>
                  </div>

                  {/* Payment details box */}
                  <div className="p-5 border-b" style={{ ...border, background: '#0f1f1a' }}>
                    <p className="text-xs font-semibold text-green uppercase tracking-widest mb-4">Payment Details</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {/* Paybill */}
                      <div className="rounded-xl p-4" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                        <p className="text-xs text-gray-luxury mb-1">Paybill Number</p>
                        <p className="text-2xl font-bold font-mono text-white">{MPESA_PAYBILL}</p>
                        <CopyBtn value={MPESA_PAYBILL} label="Paybill" />
                      </div>
                      {/* Account */}
                      <div className="rounded-xl p-4" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                        <p className="text-xs text-gray-luxury mb-1">Account Number</p>
                        <p className="text-lg font-bold font-mono text-white">{MPESA_ACCOUNT}</p>
                        <CopyBtn value={MPESA_ACCOUNT} label="Account no." />
                      </div>
                      {/* Amount */}
                      <div className="rounded-xl p-4" style={{ background: '#0a2d1f', border: '1px solid rgba(0,200,150,0.3)' }}>
                        <p className="text-xs text-gray-luxury mb-1">Amount to Pay</p>
                        <p className="text-2xl font-bold text-green">KSh {Math.ceil(total).toLocaleString()}</p>
                        <CopyBtn value={String(Math.ceil(total))} label="Amount" />
                      </div>
                    </div>
                  </div>

                  {/* Step-by-step */}
                  <div className="p-5 border-b space-y-3" style={border}>
                    <p className="text-xs font-semibold text-gray-luxury uppercase tracking-wider">How to pay</p>
                    {[
                      <>Go to <strong className="text-white">M-Pesa</strong> → <strong className="text-white">Lipa na M-Pesa</strong> → <strong className="text-white">Pay Bill</strong></>,
                      <>Enter Business No: <strong className="text-white font-mono">{MPESA_PAYBILL}</strong> &nbsp;|&nbsp; Account No: <strong className="text-white font-mono">{MPESA_ACCOUNT}</strong></>,
                      <>Enter Amount: <strong className="text-green font-mono">KSh {Math.ceil(total).toLocaleString()}</strong></>,
                      <>Enter your <strong className="text-white">M-Pesa PIN</strong> and confirm. You'll receive an SMS with a confirmation code like <span className="font-mono bg-white/10 px-1.5 py-0.5 rounded text-green">RBC5XXXXXX</span></>,
                      <>Paste that code below and click <strong className="text-white">Confirm Order</strong></>,
                    ].map((t, i) => (
                      <div key={i} className="flex gap-3 text-sm text-gray-luxury">
                        <span className="w-6 h-6 rounded-full bg-green/20 text-green text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>

                  {/* Code input */}
                  <form onSubmit={handleConfirmPayment} className="p-5 space-y-4">
                    <div>
                      <label className={label}>M-Pesa Confirmation Code *</label>
                      <input
                        value={mpesaCode}
                        onChange={e => setMpesaCode(e.target.value.toUpperCase())}
                        className="input w-full text-xl font-mono tracking-widest uppercase"
                        placeholder="e.g. RBC5AB12XY"
                        maxLength={20}
                      />
                      <p className="text-xs text-gray-luxury mt-1.5">Found in the M-Pesa SMS you received after paying</p>
                    </div>
                    <div className="flex gap-3">
                      <button type="button" onClick={() => setStep('details')} className="btn-outline flex-shrink-0 py-3 px-5" disabled={loading}>
                        ← Back
                      </button>
                      <button type="submit" disabled={loading || !mpesaCode.trim()} className="btn-primary flex-1 py-3 text-base disabled:opacity-60">
                        {loading ? 'Placing Order...' : 'Confirm Order →'}
                      </button>
                    </div>
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-luxury pt-1">
                      <FiLock className="w-3.5 h-3.5" />
                      Payment verified by our team within 1–2 hours
                    </div>
                  </form>
                </div>

                {/* Call us */}
                <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: '#111827', border: '1px solid #1e3a5f' }}>
                  <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FiPhone className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Prefer to order by phone?</p>
                    <p className="text-xs text-gray-luxury">Call us: <strong className="text-white">0707 156 062 / 0726 395 577</strong> and we'll take your order directly.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl p-5 md:p-6 lg:sticky lg:top-24" style={card}>
              <h3 className="font-semibold text-white mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <div className="relative w-11 h-11 flex-shrink-0 rounded-lg overflow-hidden" style={{ background: '#2a2a2a' }}>
                      <Image
                        src={product.images?.[0] ?? 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=100'}
                        alt={product.name} fill className="object-cover"
                      />
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-green text-obsidian text-xs rounded-full flex items-center justify-center font-bold">
                        {quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{product.name}</p>
                      <p className="text-xs text-gray-luxury">{formatPrice(product.price)} × {quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-white">{formatPrice(product.price * quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 text-sm" style={border}>
                <div className="flex justify-between text-gray-luxury">
                  <span>Subtotal</span><span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-luxury">
                  <span>Delivery</span>
                  <span>{shipping === 0 ? <span className="text-green font-semibold">Free</span> : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-bold text-white text-base pt-2 border-t" style={border}>
                  <span>Total</span>
                  <span className="text-green text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              {step === 'payment' && (
                <div className="mt-4 p-4 rounded-xl text-center" style={{ background: '#0a2d1f', border: '1px solid rgba(0,200,150,0.3)' }}>
                  <p className="text-xs text-gray-luxury mb-1">Pay exactly</p>
                  <p className="text-2xl font-bold text-green">KSh {Math.ceil(total).toLocaleString()}</p>
                  <p className="text-xs text-gray-luxury mt-1">Paybill <strong className="text-white">{MPESA_PAYBILL}</strong> · Acc <strong className="text-white">{MPESA_ACCOUNT}</strong></p>
                  <CopyBtn value={String(Math.ceil(total))} label="Amount" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
