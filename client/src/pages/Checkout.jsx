import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { FiCheck } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import toast from 'react-hot-toast'

const steps = ['Details', 'Payment', 'Confirm']

export default function Checkout() {
  const [step, setStep] = useState(0)
  const [payMethod, setPayMethod] = useState('mpesa')
  const [isProcessing, setIsProcessing] = useState(false)
  const { items, subtotal, clearCart } = useCart()
  const navigate = useNavigate()
  const { register, handleSubmit, watch, formState: { errors } } = useForm()

  const shipping = subtotal > 50000 ? 0 : 500
  const total = subtotal + shipping

  const onSubmitDetails = () => setStep(1)

  const onPlaceOrder = async () => {
    setIsProcessing(true)
    try {
      // Simulate API call
      await new Promise(r => setTimeout(r, 2000))
      clearCart()
      const orderId = `HFU-${Date.now().toString().slice(-6)}`
      navigate(`/order-success/${orderId}`)
    } catch {
      toast.error('Payment failed. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  if (items.length === 0) {
    navigate('/cart')
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-3xl font-bold text-brand-navy mb-8 text-center">Checkout</h1>

        {/* Steps */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                i < step ? 'bg-brand-green text-white' : i === step ? 'bg-brand-navy text-white' : 'bg-gray-200 text-gray-400'
              }`}>
                {i < step ? <FiCheck className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`ml-2 text-sm font-medium ${i === step ? 'text-brand-navy' : 'text-gray-400'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-16 h-0.5 mx-4 ${i < step ? 'bg-brand-green' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 0 && (
              <form onSubmit={handleSubmit(onSubmitDetails)} className="card p-6">
                <h2 className="font-semibold text-brand-navy text-lg mb-5">Delivery Details</h2>
                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Full Name</label>
                    <input {...register('name', { required: 'Name is required' })} className="input-field" placeholder="John Doe" />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 mb-1 block">Phone Number</label>
                    <input {...register('phone', { required: 'Phone is required' })} className="input-field" placeholder="0712 345 678" />
                    {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                  </div>
                </div>
                <div className="mb-4">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Email Address</label>
                  <input {...register('email', { required: 'Email is required' })} type="email" className="input-field" placeholder="john@example.com" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div className="mb-4">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Delivery Area</label>
                  <select {...register('area', { required: 'Area is required' })} className="input-field">
                    <option value="">Select area</option>
                    <option>Nairobi CBD (Free)</option>
                    <option>Westlands</option>
                    <option>Kilimani</option>
                    <option>Kasarani</option>
                    <option>Ngong Road</option>
                    <option>Other (contact us)</option>
                  </select>
                  {errors.area && <p className="text-red-500 text-xs mt-1">{errors.area.message}</p>}
                </div>
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Delivery Address</label>
                  <textarea {...register('address', { required: 'Address is required' })} rows={3} className="input-field resize-none" placeholder="Building name, floor, street..." />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                </div>
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Order Notes (optional)</label>
                  <textarea {...register('notes')} rows={2} className="input-field resize-none" placeholder="Any special instructions..." />
                </div>
                <button type="submit" className="btn-primary w-full">Continue to Payment</button>
              </form>
            )}

            {step === 1 && (
              <div className="card p-6">
                <h2 className="font-semibold text-brand-navy text-lg mb-5">Payment Method</h2>
                <div className="space-y-3 mb-6">
                  {[
                    { id: 'mpesa', label: 'M-Pesa', desc: 'Pay via Safaricom M-Pesa STK Push', icon: '📱' },
                    { id: 'card', label: 'Debit/Credit Card', desc: 'Visa or Mastercard', icon: '💳' },
                    { id: 'bank', label: 'Bank Transfer', desc: 'Direct bank deposit', icon: '🏦' },
                  ].map(m => (
                    <label key={m.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${payMethod === m.id ? 'border-brand-green bg-brand-green/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="pay" value={m.id} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="accent-brand-green" />
                      <span className="text-xl">{m.icon}</span>
                      <div>
                        <p className="font-semibold text-brand-navy text-sm">{m.label}</p>
                        <p className="text-gray-500 text-xs">{m.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {payMethod === 'mpesa' && (
                  <div className="bg-brand-green/5 border border-brand-green/20 rounded-xl p-4 mb-6">
                    <p className="text-sm text-gray-700 mb-3">Enter your M-Pesa number to receive STK Push</p>
                    <input className="input-field" placeholder="07XX XXX XXX" defaultValue="" />
                  </div>
                )}
                {payMethod === 'card' && (
                  <div className="space-y-3 mb-6">
                    <input className="input-field" placeholder="Card Number" />
                    <div className="grid grid-cols-2 gap-3">
                      <input className="input-field" placeholder="MM/YY" />
                      <input className="input-field" placeholder="CVV" />
                    </div>
                    <input className="input-field" placeholder="Cardholder Name" />
                  </div>
                )}
                {payMethod === 'bank' && (
                  <div className="bg-gray-50 rounded-xl p-4 mb-6 text-sm text-gray-700 space-y-1">
                    <p><strong>Bank:</strong> Equity Bank Kenya</p>
                    <p><strong>Account Name:</strong> Homefixups Hardware Ltd</p>
                    <p><strong>Account No:</strong> 0123456789</p>
                    <p><strong>Branch:</strong> Nairobi CBD</p>
                    <p className="text-xs text-gray-400 mt-2">Send payment proof to info@homefixups.co.ke</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="btn-outline flex-1">Back</button>
                  <button onClick={() => setStep(2)} className="btn-primary flex-1">Review Order</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="card p-6">
                <h2 className="font-semibold text-brand-navy text-lg mb-5">Confirm Order</h2>
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <img src={item.images[0]} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-brand-navy truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold text-brand-navy text-sm">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-4 space-y-2 mb-6 text-sm">
                  <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                  <div className="flex justify-between text-gray-600"><span>Delivery</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div>
                  <div className="flex justify-between font-bold text-brand-navy text-base pt-2 border-t border-gray-100"><span>Total</span><span>{formatPrice(total)}</span></div>
                </div>
                <p className="text-xs text-gray-400 mb-5">Payment via: <strong className="text-brand-navy capitalize">{payMethod}</strong></p>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-outline flex-1">Back</button>
                  <button
                    onClick={onPlaceOrder}
                    disabled={isProcessing}
                    className="btn-primary flex-1 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : 'Place Order'}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary sidebar */}
          <div>
            <div className="card p-5 sticky top-24">
              <h3 className="font-semibold text-brand-navy mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600 truncate mr-2">{item.name} × {item.quantity}</span>
                    <span className="font-medium text-brand-navy flex-shrink-0">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 pt-3">
                <div className="flex justify-between font-bold text-brand-navy">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
