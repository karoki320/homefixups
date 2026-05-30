import Link from 'next/link'
import Image from 'next/image'
import { FiCalendar, FiArrowRight } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/server'
import type { BlogPost } from '@/types'

export const metadata = {
  title: 'Blog | Homefixups Hardware',
  description: 'Home improvement tips, design inspiration, and hardware guides from the Homefixups team.',
}

async function getPosts(): Promise<BlogPost[]> {
  const supabase = createClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('is_published', true)
    .order('published_at', { ascending: false })
  return data ?? []
}

export default async function BlogPage() {
  const posts = await getPosts()

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-14">
        <p className="text-green text-sm font-semibold uppercase tracking-widest mb-3">From Our Team</p>
        <h1 className="section-title mb-4">Home Improvement Blog</h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Tips, guides, and inspiration for transforming your Kenyan home.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No posts yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <article key={post.id} className={`card group overflow-hidden ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              {post.cover_image && (
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                  <Image
                    src={post.cover_image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <FiCalendar className="w-3.5 h-3.5" />
                  <span>{post.published_at ? new Date(post.published_at).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Draft'}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="font-display font-bold text-navy text-lg leading-tight hover:text-green transition-colors mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                </Link>
                {post.excerpt && (
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">{post.excerpt}</p>
                )}
                <Link href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:gap-2.5 transition-all">
                  Read More <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
