import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { FiStar, FiTruck, FiShield, FiRefreshCw, FiArrowLeft } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/server'
import AddToCartButton from '@/components/store/AddToCartButton'
import ProductCard from '@/components/store/ProductCard'
import { formatPrice, getDiscount } from '@/lib/utils'
import type { Product, Review } from '@/types'

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }

async function getProduct(slug: string): Promise<Product | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(id,name,slug)')
    .eq('slug', slug)
    .eq('is_active', true)
    .single()
  return data as Product | null
}

async function getRelated(categoryId: string, excludeId: string): Promise<Product[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('products')
    .select('*, category:categories(id,name,slug)')
    .eq('category_id', categoryId)
    .eq('is_active', true)
    .neq('id', excludeId)
    .limit(4)
  return (data as Product[]) ?? []
}

async function getReviews(productId: string): Promise<Review[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('reviews')
    .select('*, profile:profiles(name)')
    .eq('product_id', productId)
    .eq('is_approved', true)
    .order('created_at', { ascending: false })
    .limit(10)
  return data ?? []
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)
  if (!product) return {}
  return { title: `${product.name} | Homefixups Hardware`, description: product.description?.slice(0, 150) }
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProduct(params.slug)
  if (!product) notFound()

  const [related, reviews] = await Promise.all([
    getRelated(product.category_id ?? '', product.id),
    getReviews(product.id),
  ])

  const discount = getDiscount(product.price, product.original_price)
  const images = product.images?.length ? product.images : ['https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800']

  return (
    <div className="bg-obsidian min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-12">

        {/* Breadcrumb */}
        <nav className="text-xs text-gray-luxury mb-5 md:mb-8 flex items-center gap-1.5 flex-wrap">
          <Link href="/" className="hover:text-green transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-green transition-colors">Shop</Link>
          {product.category && <>
            <span>/</span>
            <Link href={`/shop?category=${product.category.slug}`} className="hover:text-green transition-colors">
              {product.category.name}
            </Link>
          </>}
          <span>/</span>
          <span className="text-white/40 truncate max-w-[140px] sm:max-w-xs">{product.name}</span>
        </nav>

        {/* Back button — mobile only */}
        <Link href="/shop" className="md:hidden inline-flex items-center gap-1.5 text-sm text-gray-luxury hover:text-white mb-4 transition-colors">
          <FiArrowLeft className="w-4 h-4" /> Back to Shop
        </Link>

        {/* Product main — stacked on mobile, side-by-side on desktop */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-12 mb-12 md:mb-20">
          {/* Images */}
          <div>
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden mb-2 md:mb-3" style={{ background: '#1a1a1a', aspectRatio: '1' }}>
              <Image src={images[0]} alt={product.name} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" priority />
              {discount > 0 && (
                <span className="absolute top-3 left-3 badge bg-red-500 text-white text-xs px-2.5 py-1">-{discount}%</span>
              )}
              {product.is_new && (
                <span className="absolute top-3 right-3 badge bg-green text-obsidian text-xs px-2.5 py-1">New</span>
              )}
            </div>
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, i) => (
                  <div key={i} className="relative rounded-xl overflow-hidden border-2 border-transparent hover:border-green transition-colors" style={{ background: '#2a2a2a', aspectRatio: '1' }}>
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            {product.category && (
              <Link href={`/shop?category=${product.category.slug}`}
                className="text-xs font-semibold uppercase tracking-widest text-green mb-2 block">
                {product.category.name}
              </Link>
            )}

            <h1 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 md:mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4 md:mb-5">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <FiStar key={s} className={`w-4 h-4 ${s <= Math.round(product.avg_rating ?? 0) ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-luxury">{product.avg_rating?.toFixed(1) ?? '0.0'} ({product.review_count ?? 0} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-4 md:mb-5">
              <span className="font-display text-3xl md:text-4xl font-bold text-white">{formatPrice(product.price)}</span>
              {product.original_price && (
                <span className="text-lg text-gray-luxury line-through">{formatPrice(product.original_price)}</span>
              )}
              {discount > 0 && <span className="text-sm font-bold text-red-400">Save {discount}%</span>}
            </div>

            {/* Stock */}
            <div className="mb-4 md:mb-5">
              {product.stock === 0 ? (
                <span className="inline-flex items-center text-sm font-semibold text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-1.5">Out of Stock</span>
              ) : product.stock <= 5 ? (
                <span className="inline-flex items-center text-sm font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 rounded-lg px-3 py-1.5">Only {product.stock} left</span>
              ) : (
                <span className="inline-flex items-center text-sm font-semibold text-green bg-green/10 border border-green/20 rounded-lg px-3 py-1.5">In Stock</span>
              )}
            </div>

            {product.sku && <p className="text-xs text-gray-luxury mb-3">SKU: <span className="font-mono text-white/60">{product.sku}</span></p>}

            {product.description && (
              <p className="text-gray-luxury leading-relaxed mb-5 md:mb-7 text-sm md:text-base">{product.description}</p>
            )}

            {/* Add to cart — full width on mobile */}
            <div className="mb-5">
              <AddToCartButton product={product} />
            </div>

            {/* Guarantees */}
            <div className="pt-5 border-t grid grid-cols-3 gap-3 md:gap-4 mt-auto" style={{ borderColor: '#2a2a2a' }}>
              {[
                { icon: FiTruck,     label: 'Free delivery over KSh 10k' },
                { icon: FiShield,    label: 'Genuine products' },
                { icon: FiRefreshCw, label: '7-day returns' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <div className="w-9 h-9 rounded-xl bg-green/10 border border-green/20 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-green" />
                  </div>
                  <span className="text-[10px] sm:text-xs text-gray-luxury leading-tight">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-12 md:mb-20">
          <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-5 md:mb-8">
            Customer Reviews ({reviews.length})
          </h2>
          {reviews.length === 0 ? (
            <div className="rounded-2xl p-8 text-center" style={card}>
              <p className="text-gray-luxury text-sm">No reviews yet. Be the first to review this product.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {reviews.map((r: Review) => (
                <div key={r.id} className="rounded-2xl p-4 md:p-5" style={card}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="font-semibold text-white text-sm">{(r as any).profile?.name ?? 'Customer'}</p>
                      <p className="text-xs text-gray-luxury">{new Date(r.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex flex-shrink-0">
                      {[1,2,3,4,5].map(s => (
                        <FiStar key={s} className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-yellow-400 fill-yellow-400' : 'text-white/20'}`} />
                      ))}
                    </div>
                  </div>
                  {r.title && <p className="font-semibold text-white text-sm mb-1">{r.title}</p>}
                  {r.body && <p className="text-gray-luxury text-sm leading-relaxed">{r.body}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-5 md:mb-8">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
