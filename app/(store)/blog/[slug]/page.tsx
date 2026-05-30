import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { FiCalendar, FiArrowLeft } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/server'
import type { BlogPost } from '@/types'

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = createClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single()
  return data
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) return {}
  return { title: `${post.title} | Homefixups Blog`, description: post.excerpt }
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green mb-8 transition-colors">
        <FiArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      {post.cover_image && (
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-luxury">
          <Image src={post.cover_image} alt={post.title} fill className="object-cover" priority />
        </div>
      )}

      <div className="flex items-center gap-3 text-sm text-gray-400 mb-4">
        <FiCalendar className="w-4 h-4" />
        <span>{post.published_at ? new Date(post.published_at).toLocaleDateString('en-KE', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</span>
      </div>

      <h1 className="font-display text-4xl font-bold text-navy leading-tight mb-6">{post.title}</h1>

      {post.excerpt && (
        <p className="text-lg text-gray-500 leading-relaxed border-l-4 border-green pl-5 mb-8">{post.excerpt}</p>
      )}

      {post.content && (
        <div
          className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-navy prose-a:text-green"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      )}
    </div>
  )
}
