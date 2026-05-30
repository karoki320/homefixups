'use client'

import { useState } from 'react'
import { FiShoppingCart, FiMinus, FiPlus } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import type { Product } from '@/types'

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem, isInCart, items, updateQty, removeItem } = useCart()
  const [qty, setQty] = useState(1)

  const cartItem = items.find(i => i.product.id === product.id)
  const inCart   = isInCart(product.id)

  if (product.stock === 0) {
    return (
      <button disabled className="w-full py-4 rounded-xl bg-gray-100 text-gray-400 font-semibold cursor-not-allowed">
        Out of Stock
      </button>
    )
  }

  if (inCart && cartItem) {
    return (
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 bg-gray-50 rounded-xl border border-gray-200 px-4 py-3">
          <button onClick={() => updateQty(product.id, cartItem.quantity - 1)}
            className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy hover:bg-red-50 hover:text-red-500 transition-colors">
            <FiMinus className="w-4 h-4" />
          </button>
          <span className="font-bold text-navy w-6 text-center">{cartItem.quantity}</span>
          <button onClick={() => updateQty(product.id, cartItem.quantity + 1)}
            disabled={cartItem.quantity >= product.stock}
            className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy hover:bg-green-50 hover:text-green transition-colors disabled:opacity-40">
            <FiPlus className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-3">
          <button onClick={() => removeItem(product.id)}
            className="py-3 rounded-xl border border-red-200 text-red-500 text-sm font-semibold hover:bg-red-50 transition-colors">
            Remove
          </button>
          <a href="/cart" className="py-3 rounded-xl bg-green text-white text-sm font-semibold text-center hover:bg-green-dark transition-colors">
            View Cart
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-4">
      <div className="flex items-center gap-3 bg-gray-50 rounded-xl border border-gray-200 px-4 py-3">
        <button onClick={() => setQty(q => Math.max(1, q - 1))}
          className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy hover:bg-gray-100 transition-colors">
          <FiMinus className="w-4 h-4" />
        </button>
        <span className="font-bold text-navy w-6 text-center">{qty}</span>
        <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
          className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-navy hover:bg-gray-100 transition-colors">
          <FiPlus className="w-4 h-4" />
        </button>
      </div>
      <button onClick={() => addItem(product, qty)}
        className="flex-1 flex items-center justify-center gap-2 btn-primary py-4 text-base">
        <FiShoppingCart className="w-5 h-5" />
        Add to Cart
      </button>
    </div>
  )
}
