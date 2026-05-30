import { Link } from 'react-router-dom'
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

export default function Cart() {
  const { items, removeItem, updateQty, subtotal, clearCart } = useCart()
  const shipping = subtotal > 50000 ? 0 : 500
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-20">
        <FiShoppingBag className="w-20 h-20 text-gray-200 mb-6" />
        <h2 className="font-display text-2xl font-bold text-brand-navy mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary">Start Shopping</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-display text-3xl font-bold text-brand-navy">Shopping Cart</h1>
          <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-700 transition-colors">Clear Cart</button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.id} className="card p-4 flex gap-4">
                <Link to={`/products/${item.id}`} className="flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link to={`/products/${item.id}`} className="font-semibold text-brand-navy text-sm hover:text-brand-green transition-colors line-clamp-2">
                      {item.name}
                    </Link>
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-400 mt-0.5">{item.subcategory}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} className="p-2 text-gray-500 hover:bg-gray-50 transition-colors">
                        <FiMinus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-sm font-semibold text-brand-navy w-10 text-center">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} className="p-2 text-gray-500 hover:bg-gray-50 transition-colors">
                        <FiPlus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-brand-navy">{formatPrice(item.price * item.quantity)}</p>
                      <p className="text-xs text-gray-400">{formatPrice(item.price)} each</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div className="card p-6 sticky top-24">
              <h3 className="font-display text-xl font-bold text-brand-navy mb-5">Order Summary</h3>
              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Delivery</span>
                  <span className={shipping === 0 ? 'text-brand-green font-semibold' : ''}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">Free delivery on orders over KSh 50,000</p>
                )}
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-brand-navy">
                  <span>Total</span>
                  <span className="text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full flex items-center justify-center gap-2 mb-3">
                Proceed to Checkout <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="btn-outline w-full flex items-center justify-center gap-2">
                <FiArrowLeft className="w-4 h-4" /> Continue Shopping
              </Link>

              <div className="mt-5 pt-5 border-t border-gray-100">
                <p className="text-xs text-gray-500 text-center mb-3">Accepted payments</p>
                <div className="flex justify-center gap-2">
                  {['M-Pesa', 'Visa', 'Mastercard'].map(m => (
                    <span key={m} className="badge bg-gray-100 text-gray-600 text-xs px-2 py-1">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
