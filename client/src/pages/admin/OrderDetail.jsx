import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiCheck } from 'react-icons/fi'
import { formatPrice } from '../../data/products'
import toast from 'react-hot-toast'

const ORDER_STATUSES = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled']

// Mock order detail
const mockOrder = {
  id: 'uuid-1', order_number: 'HFU-001234', status: 'processing', payment_status: 'paid', payment_method: 'mpesa',
  customer_name: 'James Mwangi', customer_email: 'james@email.com', customer_phone: '0712345678',
  subtotal: 45000, shipping_fee: 0, discount_amount: 0, total: 45000,
  created_at: '2024-03-15T14:00:00', notes: '',
  shipping_address: { full_name: 'James Mwangi', phone: '0712345678', address_line1: 'Westlands, Nairobi', area: 'Westlands', city: 'Nairobi' },
  items: [
    { id: 1, product_name: 'Luxury Rain Shower System', product_sku: 'HFU-SHW-001', quantity: 1, unit_price: 45000, total_price: 45000 },
  ]
}

export default function AdminOrderDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(mockOrder)
  const [newStatus, setNewStatus] = useState(order.status)
  const [updating, setUpdating] = useState(false)

  const updateStatus = async () => {
    setUpdating(true)
    await new Promise(r => setTimeout(r, 600))
    setOrder(o => ({ ...o, status: newStatus }))
    toast.success('Order status updated')
    setUpdating(false)
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700', confirmed: 'bg-blue-100 text-blue-700',
    processing: 'bg-purple-100 text-purple-700', shipped: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700',
  }

  const stepIndex = ORDER_STATUSES.indexOf(order.status)

  return (
    <div className="max-w-4xl space-y-5">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/admin/orders')} className="p-2 text-gray-500 hover:text-brand-navy transition-colors">
          <FiArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Order {order.order_number}</h2>
          <p className="text-gray-400 text-sm">{new Date(order.created_at).toLocaleString()}</p>
        </div>
        <span className={`badge ml-auto ${statusColors[order.status]}`}>{order.status}</span>
      </div>

      {/* Order progress */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-4">Order Progress</h3>
        <div className="flex items-center">
          {ORDER_STATUSES.slice(0, -1).map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${i <= stepIndex ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-400'}`}>
                {i < stepIndex ? <FiCheck className="w-4 h-4" /> : i + 1}
              </div>
              <p className={`text-xs ml-1 hidden md:block capitalize ${i <= stepIndex ? 'text-brand-green font-semibold' : 'text-gray-400'}`}>{s}</p>
              {i < ORDER_STATUSES.length - 2 && <div className={`flex-1 h-0.5 mx-2 ${i < stepIndex ? 'bg-brand-green' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        {/* Items */}
        <div className="lg:col-span-2 card">
          <div className="p-4 border-b border-gray-100"><h3 className="font-semibold text-brand-navy">Order Items</h3></div>
          <div className="divide-y divide-gray-100">
            {order.items.map(item => (
              <div key={item.id} className="p-4 flex justify-between items-center">
                <div>
                  <p className="font-medium text-brand-navy text-sm">{item.product_name}</p>
                  <p className="text-xs text-gray-400">{item.product_sku} × {item.quantity}</p>
                </div>
                <p className="font-semibold text-brand-navy">{formatPrice(item.total_price)}</p>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-100 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Shipping</span><span>{order.shipping_fee === 0 ? 'Free' : formatPrice(order.shipping_fee)}</span></div>
            <div className="flex justify-between font-bold text-brand-navy text-base pt-2 border-t border-gray-100"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Update status */}
          <div className="card p-4">
            <h3 className="font-semibold text-brand-navy mb-3">Update Status</h3>
            <select value={newStatus} onChange={e => setNewStatus(e.target.value)} className="input-field mb-3 capitalize">
              {ORDER_STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
            </select>
            <button onClick={updateStatus} disabled={updating || newStatus === order.status} className="btn-primary w-full disabled:opacity-60">
              {updating ? 'Updating...' : 'Save Status'}
            </button>
          </div>

          {/* Customer */}
          <div className="card p-4">
            <h3 className="font-semibold text-brand-navy mb-3">Customer</h3>
            <p className="text-sm font-medium text-brand-navy">{order.customer_name}</p>
            <p className="text-xs text-gray-500">{order.customer_email}</p>
            <p className="text-xs text-gray-500">{order.customer_phone}</p>
          </div>

          {/* Shipping */}
          <div className="card p-4">
            <h3 className="font-semibold text-brand-navy mb-3">Delivery Address</h3>
            <p className="text-sm text-gray-600">{order.shipping_address.address_line1}</p>
            <p className="text-sm text-gray-600">{order.shipping_address.area}, {order.shipping_address.city}</p>
            <p className="text-xs text-gray-400 mt-1">{order.shipping_address.phone}</p>
          </div>

          {/* Payment */}
          <div className="card p-4">
            <h3 className="font-semibold text-brand-navy mb-2">Payment</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Method</span>
              <span className="font-medium capitalize">{order.payment_method}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-500">Status</span>
              <span className="badge bg-green-100 text-green-700">{order.payment_status}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
