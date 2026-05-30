import { Link, useParams } from 'react-router-dom'
import { FiCheckCircle, FiShoppingBag, FiHome } from 'react-icons/fi'

export default function OrderSuccess() {
  const { orderId } = useParams()
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-20">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-24 h-24 bg-brand-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <FiCheckCircle className="w-12 h-12 text-brand-green" />
        </div>
        <h1 className="font-display text-3xl font-bold text-brand-navy mb-2">Order Placed!</h1>
        <p className="text-gray-500 mb-2">Thank you for your purchase.</p>
        <p className="text-sm font-semibold text-brand-navy mb-6">Order ID: <span className="text-brand-green">{orderId}</span></p>
        <p className="text-sm text-gray-500 mb-8">
          We'll confirm your order via WhatsApp/call shortly. Our team will contact you to arrange delivery.
          For queries call <strong>0707 156 062</strong>.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/account" className="btn-primary flex items-center justify-center gap-2">
            <FiShoppingBag className="w-4 h-4" /> Track Order
          </Link>
          <Link to="/" className="btn-outline flex items-center justify-center gap-2">
            <FiHome className="w-4 h-4" /> Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}
