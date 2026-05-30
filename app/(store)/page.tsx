import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import Image from 'next/image'
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw, FiPhone } from 'react-icons/fi'
import type { Product, Category } from '@/types'
import HeroSlideshow from '@/components/store/HeroSlideshow'
import ProductCard from '@/components/store/ProductCard'
import NewsletterForm from '@/components/store/NewsletterForm'

export default async function HomePage() {
  const supabase = createClient()

  const [{ data: categories }, { data: featured }, { data: newArrivals }] = await Promise.all([
    supabase.from('categories').select('*').order('sort_order').limit(6),
    supabase.from('products').select('*, category:categories(*)').eq('is_featured', true).eq('is_active', true).limit(8),
    supabase.from('products').select('*, category:categories(*)').eq('is_new', true).eq('is_active', true).limit(4),
  ])

  return (
    <main className="bg-obsidian">
      {/* ── Hero Slideshow ── */}
      <HeroSlideshow />

      {/* ── Trust Bar ── */}
      <section className="bg-obsidian-light border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { icon: FiTruck,     title: 'Free Delivery',    sub: 'Orders over KSh 10,000' },
            { icon: FiShield,    title: 'Quality Assured',  sub: 'Certified products only' },
            { icon: FiRefreshCw, title: 'Easy Returns',     sub: '7-day return policy' },
            { icon: FiPhone,     title: 'Expert Support',   sub: 'Call 0707 156 062' },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-green/10 border border-green/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 md:w-5 md:h-5 text-green" />
              </div>
              <div>
                <p className="text-xs md:text-sm font-semibold text-white">{title}</p>
                <p className="text-[10px] md:text-xs text-gray-luxury mt-0.5">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ── */}
      {categories && categories.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-2 md:mb-3">Our Collections</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Shop by Category</h2>
            <div className="luxury-divider mt-3 md:mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {(categories as Category[]).map((cat, i) => (
              <Link key={cat.id} href={`/shop?category=${cat.slug}`}
                className={`group relative overflow-hidden rounded-xl md:rounded-2xl ${i === 0 ? 'md:row-span-2' : ''}`}
                style={{ minHeight: i === 0 ? '320px' : '150px' }}>
                {cat.image_url ? (
                  <Image src={cat.image_url} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-obsidian-mid to-navy" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                  <h3 className="font-display text-base md:text-xl font-bold text-white">{cat.name}</h3>
                  <p className="text-green text-xs font-semibold tracking-wider mt-0.5 md:mt-1 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    Explore <FiArrowRight className="w-3 h-3" />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── Featured Products ── */}
      {featured && featured.length > 0 && (
        <section className="py-12 md:py-20 bg-obsidian-light border-y border-obsidian-border">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-end justify-between mb-8 md:mb-14">
              <div>
                <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-2 md:mb-3">Handpicked for You</p>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-white">Featured Products</h2>
                <div className="w-12 h-px bg-green mt-3 md:mt-4" />
              </div>
              <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm text-gray-luxury hover:text-green transition-colors">
                View All <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
              {(featured as Product[]).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link href="/shop" className="btn-outline">View All Products <FiArrowRight className="w-4 h-4" /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Dark Banner ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-obsidian to-obsidian" />
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #00c896 0%, transparent 50%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-14 md:py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-10">
          <div className="max-w-xl">
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3 md:mb-4">Showroom Experience</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              Visit Our Nairobi<br />Showroom
            </h2>
            <p className="text-gray-luxury mt-4 md:mt-5 leading-relaxed text-sm md:text-base">
              Experience our premium hardware collection in person. Our experts are ready to help you find the perfect fixtures for your home.
            </p>
            <div className="mt-6 md:mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Get Directions <FiArrowRight className="w-4 h-4" /></Link>
              <a href="tel:0707156062" className="btn-outline">Call Us Now</a>
            </div>
          </div>
          <div className="glass rounded-2xl p-5 md:p-8 w-full md:w-auto md:min-w-[260px]">
            <h4 className="font-display text-lg font-semibold text-white mb-4">Store Hours</h4>
            {[
              ['Mon – Fri', '8:00 AM – 6:00 PM'],
              ['Saturday', '9:00 AM – 5:00 PM'],
              ['Sunday', '10:00 AM – 3:00 PM'],
            ].map(([day, hours]) => (
              <div key={day} className="flex justify-between text-sm py-2.5 border-b border-white/10 last:border-0">
                <span className="text-gray-luxury">{day}</span>
                <span className="text-white font-medium">{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      {newArrivals && newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="text-center mb-8 md:mb-14">
            <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-2 md:mb-3">Just Landed</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white">New Arrivals</h2>
            <div className="luxury-divider mt-3 md:mt-4" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {(newArrivals as Product[]).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* ── Newsletter ── */}
      <section className="bg-obsidian-light border-t border-obsidian-border">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-12 md:py-20 text-center">
          <p className="text-green text-xs font-semibold tracking-[0.3em] uppercase mb-3 md:mb-4">Stay in the Loop</p>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-white">Exclusive Offers & Tips</h2>
          <p className="text-gray-luxury mt-3 md:mt-4 mb-6 md:mb-8 text-sm md:text-base">Subscribe for deals, home improvement tips, and new arrivals straight to your inbox.</p>
          <NewsletterForm />
        </div>
      </section>
    </main>
  )
}
