import { Link } from 'react-router-dom'
import { FiArrowRight, FiShield, FiTruck, FiPhone, FiStar } from 'react-icons/fi'
import { products, categories, formatPrice } from '../data/products'
import ProductCard from '../components/product/ProductCard'

const heroSlides = [
  {
    title: 'Luxury Shower Systems',
    subtitle: 'Transform your bathroom into a 5-star experience',
    cta: 'Shop Showers',
    href: '/products?category=shower',
    bg: 'from-brand-navy-dark via-brand-navy to-brand-navy-light',
    accent: 'bg-brand-green',
  },
  {
    title: 'Premium Kitchen Sinks',
    subtitle: 'Where function meets timeless design',
    cta: 'Explore Kitchen',
    href: '/products?category=kitchen',
    bg: 'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
    accent: 'bg-brand-gold',
  },
]

const trustBadges = [
  { icon: FiShield, title: 'Genuine Products', desc: 'All products are 100% authentic' },
  { icon: FiTruck, title: 'Nairobi Delivery', desc: 'Same-day delivery within CBD' },
  { icon: FiPhone, title: '24/7 Support', desc: 'Expert advice always available' },
  { icon: FiStar, title: 'Quality Guaranteed', desc: 'Up to 10-year manufacturer warranty' },
]

const testimonials = [
  { name: 'James Mwangi', role: 'Interior Designer', text: 'Homefixups has the best range of bathroom fixtures in Nairobi. The quality is unmatched and delivery is always prompt.', rating: 5 },
  { name: 'Sarah Kamau', role: 'Homeowner', text: 'I renovated my entire bathroom with products from Homefixups. The digital mixer is incredible — precise temperature every time!', rating: 5 },
  { name: 'David Ochieng', role: 'Contractor', text: 'My go-to supplier for all hardware needs. Competitive pricing, genuine products, and knowledgeable staff.', rating: 5 },
]

export default function Home() {
  const featured = products.filter(p => p.featured)
  const newProducts = products.filter(p => p.new)

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] bg-hero-gradient flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-green/20 border border-brand-green/30 text-brand-green text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></span>
                New Arrivals Just In
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                Elevate Your
                <span className="text-brand-green block">Home's Style</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-xl">
                Nairobi's premier hardware store for luxury bathroom accessories, shower systems, kitchen sinks, and digital mixers. Quality that transforms spaces.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-primary flex items-center gap-2">
                  Shop Now <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="btn-outline-green flex items-center gap-2">
                  Get a Quote
                </Link>
              </div>
              <div className="flex items-center gap-8 mt-10 text-white/60 text-sm">
                <div><span className="text-2xl font-bold text-white block">500+</span>Products</div>
                <div className="w-px h-8 bg-white/20"></div>
                <div><span className="text-2xl font-bold text-white block">2,000+</span>Happy Customers</div>
                <div className="w-px h-8 bg-white/20"></div>
                <div><span className="text-2xl font-bold text-white block">8+</span>Years Experience</div>
              </div>
            </div>
            {/* Hero image collage */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=400" alt="Luxury shower" className="w-full h-48 object-cover rounded-2xl shadow-2xl" />
                <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400" alt="Kitchen sink" className="w-full h-32 object-cover rounded-2xl shadow-xl" />
              </div>
              <div className="mt-8 space-y-4">
                <img src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400" alt="Digital mixer" className="w-full h-32 object-cover rounded-2xl shadow-xl" />
                <img src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400" alt="Bathroom" className="w-full h-48 object-cover rounded-2xl shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-brand-cream border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {trustBadges.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <p className="font-semibold text-brand-navy text-sm">{title}</p>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">Find exactly what you need for your renovation</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group text-center p-4 rounded-2xl border border-gray-100 hover:border-brand-green/30 hover:bg-brand-green/5 transition-all duration-200"
              >
                <div className="text-3xl mb-2">{cat.icon}</div>
                <p className="text-xs font-semibold text-brand-navy group-hover:text-brand-green transition-colors leading-tight">{cat.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="section-subtitle">Handpicked premium selections</p>
            </div>
            <Link to="/products" className="text-brand-green font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
              View All <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner CTA */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-brand-green font-semibold text-sm uppercase tracking-wider">Special Offer</span>
              <h2 className="font-display text-4xl font-bold text-white mt-2 mb-4">
                Complete Bathroom Package Deals
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Get up to 20% off when you buy a complete bathroom set. Shower system, basin tap, accessories and more — all in one go.
              </p>
              <Link to="/products" className="btn-primary">
                Explore Packages
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              {[
                { value: '20%', label: 'Max Discount' },
                { value: 'KSh 5,000', label: 'Min Savings' },
                { value: '5 yr', label: 'Avg Warranty' },
                { value: 'Free', label: 'CBD Delivery' },
              ].map(({ value, label }) => (
                <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <p className="font-display text-3xl font-bold text-brand-green">{value}</p>
                  <p className="text-gray-300 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-end justify-between mb-10">
              <div>
                <h2 className="section-title">New Arrivals</h2>
                <p className="section-subtitle">Fresh stock, just arrived</p>
              </div>
              <Link to="/products?new=true" className="text-brand-green font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                See All New <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-20 bg-brand-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-subtitle">Trusted by homeowners, designers, and contractors across Nairobi</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(t => (
              <div key={t.name} className="card p-6">
                <div className="flex mb-3">
                  {[1,2,3,4,5].map(s => (
                    <FiStar key={s} className="w-4 h-4 text-brand-gold fill-brand-gold" />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-navy rounded-full flex items-center justify-center text-white font-semibold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-brand-navy text-sm">{t.name}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Us / Contact strip */}
      <section className="bg-brand-green py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center text-white">
          <h3 className="font-display text-3xl font-bold mb-2">Visit Our Showroom</h3>
          <p className="text-white/80 mb-2">Familia Business Center, Mfangano-Luthuli Lane, opposite Sheraton Hotel, Shop M2/3, 1st Floor, Nairobi</p>
          <p className="text-white/80 mb-6">Mon–Sat: 8:00am – 6:00pm</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:0707156062" className="bg-white text-brand-green font-semibold px-6 py-3 rounded-lg hover:bg-brand-cream transition-colors">
              📞 0707 156 062
            </a>
            <Link to="/contact" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-brand-green transition-colors">
              Get Directions
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
