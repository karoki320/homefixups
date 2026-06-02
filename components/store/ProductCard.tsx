'use client'

import Link from 'next/link'
import Image from 'next/image'
import { FiShoppingCart, FiStar, FiEye } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { formatPrice, getDiscount } from '@/lib/utils'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, isInCart } = useCart()
  const discount = getDiscount(product.price, product.original_price)
  const img = product.images?.[0] || 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600'
  const inCart = isInCart(product.id)

  return (
    <div className="card group overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-obsidian-mid aspect-square sm:aspect-[4/3]">
        <Image
          src={img}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.is_new && <span className="badge bg-green text-obsidian text-[10px]">New</span>}
          {discount > 0 && <span className="badge bg-red-500 text-white text-[10px]">-{discount}%</span>}
          {product.stock === 0 && <span className="badge bg-gray-600 text-white text-[10px]">Sold Out</span>}
          {product.stock > 0 && product.stock <= 5 && <span className="badge bg-orange-500 text-white text-[10px]">Low</span>}
        </div>

        {/* Quick view button — always visible on mobile */}
        <div className="absolute bottom-2 right-2 md:opacity-0 md:group-hover:opacity-100 md:transition-opacity">
          <Link
            href={`/shop/${product.slug}`}
            className="w-9 h-9 glass rounded-full flex items-center justify-center text-white hover:text-green active:scale-95 transition-all"
            aria-label="View product"
          >
            <FiEye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-[10px] sm:text-xs text-green font-semibold uppercase tracking-wide mb-1 truncate">
          {product.category?.name}
        </p>
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-semibold text-white text-xs sm:text-sm leading-tight hover:text-green transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2 sm:mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <FiStar key={s} className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${s <= Math.round(product.avg_rating ?? 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}`} />
            ))}
          </div>
          <span className="text-[10px] text-gray-luxury">({product.review_count ?? 0})</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between mt-auto gap-2">
          <div className="min-w-0">
            <p className="font-bold text-white text-sm sm:text-base leading-none">{formatPrice(product.price)}</p>
            {product.original_price && (
              <p className="text-[10px] text-gray-luxury line-through mt-0.5">{formatPrice(product.original_price)}</p>
            )}
          </div>

          <button
            onClick={() => product.stock > 0 && addItem(product)}
            disabled={product.stock === 0}
            aria-label={inCart ? 'In cart' : 'Add to cart'}
            style={{ minHeight: '40px', minWidth: '40px' }}
            className={`flex-shrink-0 flex items-center justify-center gap-1 text-xs font-semibold px-2.5 sm:px-3 py-2 rounded-xl transition-all active:scale-95 ${
              product.stock === 0
                ? 'bg-obsidian-border text-gray-luxury cursor-not-allowed opacity-60'
                : inCart
                  ? 'bg-green/10 text-green border border-green'
                  : 'bg-green text-obsidian hover:bg-green-dark'
            }`}
          >
            <FiShoppingCart className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="hidden sm:inline whitespace-nowrap">{inCart ? 'Added' : 'Add'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
