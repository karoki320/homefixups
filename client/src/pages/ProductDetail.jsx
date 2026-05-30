import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FiShoppingCart, FiHeart, FiShare2, FiStar, FiCheck, FiMinus, FiPlus, FiArrowLeft, FiTruck, FiShield } from 'react-icons/fi'
import { products, formatPrice, getDiscountPercent } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/product/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === parseInt(id))
  const { addItem, isInCart } = useCart()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="font-display text-2xl text-brand-navy mb-4">Product not found</h2>
        <Link to="/products" className="btn-primary">Back to Products</Link>
      </div>
    )
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const discount = getDiscountPercent(product.price, product.originalPrice)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-brand-green transition-colors">Products</Link>
            <span>/</span>
            <Link to={`/products?category=${product.category}`} className="hover:text-brand-green transition-colors capitalize">{product.category}</Link>
            <span>/</span>
            <span className="text-brand-navy font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Images */}
          <div>
            <div className="bg-white rounded-2xl overflow-hidden shadow-luxury aspect-square mb-4">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${selectedImage === i ? 'border-brand-green' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className="badge bg-brand-green/10 text-brand-green">{product.subcategory}</span>
              {product.new && <span className="badge bg-brand-green text-white">New</span>}
              {discount > 0 && <span className="badge bg-red-500 text-white">-{discount}% OFF</span>}
            </div>

            <h1 className="font-display text-3xl font-bold text-brand-navy mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <FiStar key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'text-brand-gold fill-brand-gold' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-500">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-4xl font-bold text-brand-navy">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-xl text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

            {/* Features */}
            <ul className="space-y-2 mb-6">
              {product.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                  <FiCheck className="w-4 h-4 text-brand-green flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${product.stock > 5 ? 'bg-brand-green' : product.stock > 0 ? 'bg-orange-400' : 'bg-red-500'}`}></div>
              <span className="text-sm font-medium text-gray-700">
                {product.stock === 0 ? 'Out of stock' : product.stock <= 5 ? `Only ${product.stock} left` : 'In stock'}
              </span>
            </div>

            {/* Qty + Cart */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-3 text-gray-600 hover:bg-gray-50 transition-colors">
                    <FiMinus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-semibold text-brand-navy w-12 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="p-3 text-gray-600 hover:bg-gray-50 transition-colors">
                    <FiPlus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => addItem(product, quantity)}
                  className="flex-1 btn-primary flex items-center justify-center gap-2"
                >
                  <FiShoppingCart className="w-5 h-5" />
                  {isInCart(product.id) ? 'Update Cart' : 'Add to Cart'}
                </button>
                <button className="p-3 border border-gray-200 rounded-lg text-gray-500 hover:text-red-500 hover:border-red-200 transition-colors">
                  <FiHeart className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* SKU */}
            <p className="text-xs text-gray-400 mb-6">SKU: {product.sku}</p>

            {/* Trust */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <FiTruck className="w-5 h-5 text-brand-green" />
                <div>
                  <p className="text-xs font-semibold text-brand-navy">Free Delivery</p>
                  <p className="text-xs text-gray-500">Nairobi CBD</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl p-3">
                <FiShield className="w-5 h-5 text-brand-green" />
                <div>
                  <p className="text-xs font-semibold text-brand-navy">Genuine Product</p>
                  <p className="text-xs text-gray-500">Warranty included</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card mb-16">
          <div className="border-b border-gray-100 flex">
            {['description', 'specifications', 'reviews'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
                  activeTab === tab ? 'border-brand-green text-brand-green' : 'border-transparent text-gray-500 hover:text-brand-navy'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="p-6">
            {activeTab === 'description' && (
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            )}
            {activeTab === 'specifications' && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, val]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                    <dt className="text-sm text-gray-500">{key}</dt>
                    <dd className="text-sm font-medium text-brand-navy">{val}</dd>
                  </div>
                ))}
              </dl>
            )}
            {activeTab === 'reviews' && (
              <div className="text-center py-8">
                <FiStar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">Customer reviews coming soon. Be the first to review this product!</p>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="section-title mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
