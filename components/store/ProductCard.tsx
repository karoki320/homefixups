'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { formatPrice, getDiscount } from '@/lib/utils'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, isInCart } = useCart()
  const discount = getDiscount(product.price, product.original_price)
  const img = product.images?.[0] || 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600'

  return (
    <div className="card group overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden bg-obsidian-mid aspect-[4/3]">
        <Image src={img} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width:768px) 100vw, 33vw" />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_new && <span className="badge bg-green text-obsidian">New</span>}
          {discount > 0 && <span className="badge bg-red-500 text-white">-{discount}%</span>}
          {product.stock === 0 && <span className="badge bg-gray-600 text-white">Out of Stock</span>}
          {product.stock > 0 && product.stock <= 5 && <span className="badge bg-orange-500 text-white">Low Stock</span>}
        </div>
        {/* Hover actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button className="w-8 h-8 glass rounded-full flex items-center justify-center text-white hover:text-red-400 transition-colors">
            <FiHeart className="w-4 h-4" />
          </button>
          <Link href={`/shop/${product.slug}`} className="w-8 h-8 glass rounded-full flex items-center justify-center text-white hover:text-green transition-colors">
            <FiEye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-green font-semibold uppercase tracking-wide mb-1">{product.category?.name}</p>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-semibold text-white text-sm leading-tight hover:text-green transition-colors line-clamp-2 mb-2">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <FiStar key={s} className={`w-3.5 h-3.5 ${s <= Math.round(product.avg_rating ?? 0) ? 'text-gold fill-gold' : 'text-gray-700'}`} />
            ))}
          </div>
          <span className="text-xs text-gray-luxury">({product.review_count ?? 0})</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-white">{formatPrice(product.price)}</span>
            {product.original_price && (
              <span className="text-xs text-gray-luxury line-through ml-2">{formatPrice(product.original_price)}</span>
            )}
          </div>
          <button
            onClick={() => product.stock > 0 && addItem(product)}
            disabled={product.stock === 0}
            className={`flex items-center gap-1 text-xs font-semibold px-3 py-2 rounded-lg transition-all ${
              product.stock === 0
                ? 'bg-obsidian-border text-gray-luxury cursor-not-allowed'
                : isInCart(product.id)
                  ? 'bg-green/10 text-green border border-green'
                  : 'bg-green text-obsidian hover:bg-green-dark'
            }`}
          >
            <FiShoppingCart className="w-3.5 h-3.5" />
            {isInCart(product.id) ? 'In Cart' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  )
}
