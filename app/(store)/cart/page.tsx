'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiTrash2, FiPlus, FiMinus, FiArrowRight, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { formatPrice } from '@/lib/utils'

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="bg-obsidian min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag className="w-9 h-9 text-gray-luxury" />
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">Your Cart is Empty</h2>
          <p className="text-gray-luxury mb-8 text-sm">Looks like you haven't added anything yet.</p>
          <Link href="/shop" className="btn-primary text-base px-8 py-4">
            Start Shopping <FiArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    )
  }

  const shipping = subtotal >= 10000 ? 0 : 500
  const total    = subtotal + shipping

  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-5 md:mb-8">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white">Shopping Cart</h1>
            <p className="text-gray-luxury text-xs mt-0.5">{items.reduce((a, i) => a + i.quantity, 0)} items</p>
          </div>
          <button onClick={clearCart} className="text-sm text-red-400 hover:text-red-300 transition-colors px-2 py-1">
            Clear all
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-5 md:gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-3">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="rounded-2xl p-3.5 sm:p-4 flex gap-3" style={card}>
                {/* Image */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden" style={{ background: '#2a2a2a' }}>
                  <Image
                    src={product.images?.[0] ?? 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=200'}
                    alt={product.name} fill className="object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link href={`/shop/${product.slug}`}
                    className="font-semibold text-white text-sm hover:text-green transition-colors line-clamp-2 leading-tight">
                    {product.name}
                  </Link>
                  {product.category && (
                    <p className="text-xs text-green font-medium mt-0.5">{product.category.name}</p>
                  )}
                  <p className="text-xs text-gray-luxury mt-0.5">{formatPrice(product.price)} each</p>

                  {/* Controls row */}
                  <div className="flex items-center justify-between mt-3 gap-2">
                    {/* Qty */}
                    <div className="flex items-center rounded-xl border overflow-hidden flex-shrink-0" style={{ borderColor: '#2a2a2a', background: '#111' }}>
                      <button
                        onClick={() => updateQty(product.id, quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-gray-luxury hover:text-red-400 active:bg-red-500/10 transition-colors"
                      >
                        <FiMinus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-bold text-white">{quantity}</span>
                      <button
                        onClick={() => updateQty(product.id, quantity + 1)}
                        disabled={quantity >= product.stock}
                        className="w-9 h-9 flex items-center justify-center text-gray-luxury hover:text-green active:bg-green/10 transition-colors disabled:opacity-40"
                      >
                        <FiPlus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Price + Delete */}
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-white text-sm sm:text-base">{formatPrice(product.price * quantity)}</span>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="p-2 text-gray-luxury hover:text-red-400 active:scale-90 transition-all flex-shrink-0"
                        aria-label="Remove item"
                      >
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl p-5 lg:sticky lg:top-24" style={card}>
              <h3 className="font-semibold text-white text-base mb-5">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-luxury">
                  <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                  <span className="text-white font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-luxury">
                  <span>Delivery</span>
                  <span>{shipping === 0
                    ? <span className="text-green font-semibold">Free</span>
                    : <span className="text-white">{formatPrice(shipping)}</span>
                  }</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-luxury rounded-lg px-3 py-2" style={{ background: '#111' }}>
                    Add {formatPrice(10000 - subtotal)} more for free delivery
                  </p>
                )}
                <div className="border-t pt-4 mt-2" style={{ borderColor: '#2a2a2a' }}>
                  <div className="flex justify-between font-bold text-base">
                    <span className="text-white">Total</span>
                    <span className="text-green">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" className="btn-primary w-full mt-5 py-4 text-base">
                Checkout <FiArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/shop" className="btn-outline w-full mt-3 py-3 text-sm">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
