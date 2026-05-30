import { Link } from 'react-router-dom'
import { FiArrowRight, FiCalendar } from 'react-icons/fi'

const posts = [
  { id: 1, title: '10 Bathroom Renovation Tips for 2024', category: 'Renovation', date: 'March 10, 2024', image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600', excerpt: 'Transform your bathroom into a luxury retreat with these expert renovation tips, from choosing the right shower system to selecting the perfect taps.' },
  { id: 2, title: 'How to Choose the Right Kitchen Sink', category: 'Kitchen', date: 'February 25, 2024', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600', excerpt: 'Undermount, drop-in, or farmhouse? We break down everything you need to know about kitchen sink types and how to pick the perfect one for your home.' },
  { id: 3, title: 'Digital Mixers vs Traditional Taps: Which is Better?', category: 'Products', date: 'February 10, 2024', image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600', excerpt: 'We compare digital thermostatic mixers and traditional taps — cost, ease of use, precision, and longevity — to help you make the right choice.' },
  { id: 4, title: 'The Complete Guide to Shower Systems', category: 'Shower', date: 'January 28, 2024', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600', excerpt: 'Everything you need to know about shower systems — from rain heads and body jets to steam generators and thermostatic valves.' },
]

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-hero-gradient py-16 text-center">
        <h1 className="font-display text-4xl font-bold text-white">Home Improvement Blog</h1>
        <p className="text-gray-300 mt-2">Tips, guides, and inspiration for your renovation projects</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map(post => (
            <article key={post.id} className="card overflow-hidden group">
              <div className="overflow-hidden aspect-video">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="badge bg-brand-green/10 text-brand-green">{post.category}</span>
                  <span className="flex items-center gap-1 text-xs text-gray-400"><FiCalendar className="w-3 h-3" /> {post.date}</span>
                </div>
                <h2 className="font-display text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-green transition-colors">{post.title}</h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <button className="text-brand-green font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Read More <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
