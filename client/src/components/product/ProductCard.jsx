import { Link } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiStar, FiEye } from 'react-icons/fi'
import { useCart } from '../../context/CartContext'
import { formatPrice, getDiscountPercent } from '../../data/products'

export default function ProductCard({ product, className = '' }) {
  const { addItem, isInCart } = useCart()
  const discount = getDiscountPercent(product.price, product.originalPrice)

  return (
    <div className={`card group overflow-hidden ${className}`}>
      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50 aspect-[4/3]">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.new && (
            <span className="badge bg-brand-green text-white">New</span>
          )}
          {discount > 0 && (
            <span className="badge bg-red-500 text-white">-{discount}%</span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="badge bg-orange-500 text-white">Low Stock</span>
          )}
          {product.stock === 0 && (
            <span className="badge bg-gray-500 text-white">Out of Stock</span>
          )}
        </div>
        {/* Hover actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button className="w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-gray-600 hover:text-red-500 transition-colors">
            <FiHeart className="w-4 h-4" />
          </button>
          <Link to={`/products/${product.id}`} className="w-8 h-8 bg-white rounded-full shadow flex items-center justify-center text-gray-600 hover:text-brand-navy transition-colors">
            <FiEye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-brand-green font-semibold uppercase tracking-wide mb-1">{product.subcategory}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold text-brand-navy text-sm leading-tight hover:text-brand-green transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <FiStar
                key={s}
                className={`w-3.5 h-3.5 ${s <= Math.round(product.rating) ? 'text-brand-gold fill-brand-gold' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Price + Cart */}
        <div className="flex items-center justify-between">
          <div>
            <span className="font-bold text-brand-navy text-base">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-2">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            onClick={() => addItem(product)}
            disabled={product.stock === 0}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all ${
              product.stock === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : isInCart(product.id)
                  ? 'bg-brand-green/10 text-brand-green border border-brand-green'
                  : 'bg-brand-green text-white hover:bg-brand-green-dark'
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
