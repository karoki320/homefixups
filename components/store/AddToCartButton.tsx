'use client'

import { useState } from 'react'
import { FiShoppingCart, FiMinus, FiPlus, FiCheck } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem, isInCart, items, updateQty, removeItem } = useCart()
  const [qty, setQty] = useState(1)

  const cartItem = items.find(i => i.product.id === product.id)
  const inCart   = isInCart(product.id)

  if (product.stock === 0) {
    return (
      <button disabled className="w-full py-4 rounded-xl font-semibold cursor-not-allowed text-gray-luxury" style={{ background: '#2a2a2a' }}>
        Out of Stock
      </button>
    )
  }

  if (inCart && cartItem) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl p-4" style={{ background: '#0f2a1a', border: '1px solid rgba(0,200,150,0.3)' }}>
          <div className="flex items-center gap-2 text-sm text-green font-semibold">
            <FiCheck className="w-4 h-4" /> In your cart
          </div>
          <div className="flex items-center gap-1 rounded-xl px-1" style={{ background: '#111', border: '1px solid #2a2a2a' }}>
            <button onClick={() => updateQty(product.id, cartItem.quantity - 1)}
              className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-luxury hover:text-red-400 hover:bg-red-500/10 transition-colors">
              <FiMinus className="w-4 h-4" />
            </button>
            <span className="font-bold text-white w-8 text-center">{cartItem.quantity}</span>
            <button onClick={() => updateQty(product.id, cartItem.quantity + 1)}
              disabled={cartItem.quantity >= product.stock}
              className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-luxury hover:text-green hover:bg-green/10 disabled:opacity-40 transition-colors">
              <FiPlus className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => removeItem(product.id)}
            className="py-3.5 rounded-xl text-red-400 text-sm font-semibold hover:bg-red-500/10 transition-colors"
            style={{ border: '1px solid rgba(239,68,68,0.3)' }}>
            Remove
          </button>
          <a href="/cart"
            className="flex items-center justify-center py-3.5 rounded-xl bg-green text-obsidian text-sm font-bold hover:opacity-90 transition-opacity">
            View Cart →
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      {/* Qty selector */}
      <div className="flex items-center gap-1 rounded-xl px-1" style={{ background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
        <button onClick={() => setQty(q => Math.max(1, q - 1))}
          className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-luxury hover:text-white hover:bg-white/10 transition-colors">
          <FiMinus className="w-4 h-4" />
        </button>
        <span className="font-bold text-white w-8 text-center">{qty}</span>
        <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
          className="w-11 h-11 rounded-xl flex items-center justify-center text-gray-luxury hover:text-white hover:bg-white/10 transition-colors">
          <FiPlus className="w-4 h-4" />
        </button>
      </div>

      {/* Add to cart */}
      <button onClick={() => addItem(product, qty)}
        className="flex-1 flex items-center justify-center gap-2 btn-primary text-base py-4">
        <FiShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
    </div>
  )
}
