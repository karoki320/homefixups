'use client'

import { useState, useEffect } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import { slugify } from '@/lib/utils'
import toast from 'react-hot-toast'
import type { BlogPost } from '@/types'

const S = {
  card:   { background: '#1a1a1a', border: '1px solid #2a2a2a' },
  modal:  { background: '#111111', border: '1px solid #2a2a2a' },
  thead:  { background: '#111', borderBottom: '1px solid #2a2a2a' },
  divRow: { borderBottom: '1px solid #2a2a2a' },
  label:  'block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5',
}

export default function AdminBlogPage() {
  const [posts, setPosts]   = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal]   = useState(false)
  const [editing, setEditing] = useState<BlogPost | null>(null)
  const [saving, setSaving] = useState(false)

  const [title, setTitle]           = useState('')
  const [slug, setSlug]             = useState('')
  const [excerpt, setExcerpt]       = useState('')
  const [content, setContent]       = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [published, setPublished]   = useState(false)

  const fetchPosts = async () => {
    setLoading(true)
    const { data } = await createClient().from('blog_posts').select('*').order('created_at', { ascending: false })
    setPosts(data ?? [])
    setLoading(false)
  }

  useEffect(() => { fetchPosts() }, [])

  const openModal = (post?: BlogPost) => {
    setEditing(post ?? null)
    setTitle(post?.title ?? '')
    setSlug(post?.slug ?? '')
    setExcerpt(post?.excerpt ?? '')
    setContent(post?.content ?? post?.body ?? '')
    setCoverImage(post?.cover_image ?? '')
    setPublished(post?.is_published ?? false)
    setModal(true)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !slug) return toast.error('Title and slug required')
    setSaving(true)
    const supabase = createClient()
    const payload = {
      title, slug, excerpt: excerpt || null, content: content || null,
      cover_image: coverImage || null, is_published: published,
      published_at: published ? new Date().toISOString() : null,
    }
    const { error } = editing
      ? await supabase.from('blog_posts').update(payload).eq('id', editing.id)
      : await supabase.from('blog_posts').insert(payload)
    if (error) { toast.error(error.message); setSaving(false); return }
    toast.success(editing ? 'Post updated!' : 'Post created!')
    setModal(false)
    fetchPosts()
    setSaving(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post?')) return
    await createClient().from('blog_posts').delete().eq('id', id)
    toast.success('Deleted')
    fetchPosts()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog</h1>
          <p className="text-gray-luxury text-sm">{posts.length} posts</p>
        </div>
        <button onClick={() => openModal()} className="btn-primary flex items-center gap-2">
          <FiPlus className="w-4 h-4" /> New Post
        </button>
      </div>

      <div className="rounded-2xl overflow-hidden" style={S.card}>
        <table className="w-full text-sm">
          <thead style={S.thead}>
            <tr>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Title</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Status</th>
              <th className="text-left px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Date</th>
              <th className="text-right px-5 py-3.5 font-semibold text-gray-luxury text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(3)].map((_, i) => (
                <tr key={i} style={S.divRow}>
                  <td colSpan={4} className="px-5 py-4">
                    <div className="h-4 rounded animate-pulse" style={{ background: '#2a2a2a' }} />
                  </td>
                </tr>
              ))
            ) : posts.length === 0 ? (
              <tr><td colSpan={4} className="text-center py-12 text-gray-luxury">No posts yet</td></tr>
            ) : posts.map((post, idx) => (
              <tr key={post.id} style={{ borderBottom: idx < posts.length - 1 ? '1px solid #2a2a2a' : 'none' }}
                className="hover:bg-white/2 transition-colors">
                <td className="px-5 py-4">
                  <p className="font-medium text-white line-clamp-1">{post.title}</p>
                  <p className="text-xs text-gray-luxury font-mono">{post.slug}</p>
                </td>
                <td className="px-5 py-4">
                  <span className={`badge ${post.is_published ? 'bg-green/10 text-green border border-green/20' : 'bg-white/5 text-gray-luxury border border-white/10'}`}>
                    {post.is_published ? 'Published' : 'Draft'}
                  </span>
                </td>
                <td className="px-5 py-4 text-gray-luxury text-xs">
                  {post.published_at ? new Date(post.published_at).toLocaleDateString('en-KE') : '—'}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2 justify-end">
                    <button onClick={() => openModal(post)}
                      className="p-2 text-gray-luxury hover:text-green hover:bg-green/10 rounded-lg transition-colors">
                      <FiEdit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDelete(post.id)}
                      className="p-2 text-gray-luxury hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                      <FiTrash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="rounded-2xl w-full max-w-2xl shadow-2xl my-4" style={S.modal}>
            <div className="flex items-center justify-between p-6" style={{ borderBottom: '1px solid #2a2a2a' }}>
              <h2 className="font-semibold text-white">{editing ? 'Edit Post' : 'New Post'}</h2>
              <button onClick={() => setModal(false)} className="p-2 text-gray-luxury hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div>
                <label className={S.label}>Title *</label>
                <input value={title} onChange={e => { setTitle(e.target.value); if (!editing) setSlug(slugify(e.target.value)) }} required className="input w-full" />
              </div>
              <div>
                <label className={S.label}>Slug *</label>
                <input value={slug} onChange={e => setSlug(e.target.value)} required className="input w-full font-mono text-sm" />
              </div>
              <div>
                <label className={S.label}>Cover Image URL</label>
                <input type="url" value={coverImage} onChange={e => setCoverImage(e.target.value)} className="input w-full" placeholder="https://..." />
              </div>
              <div>
                <label className={S.label}>Excerpt</label>
                <textarea value={excerpt} onChange={e => setExcerpt(e.target.value)} rows={2} className="input w-full resize-none" />
              </div>
              <div>
                <label className={S.label}>Content (HTML or plain text)</label>
                <textarea value={content} onChange={e => setContent(e.target.value)} rows={8} className="input w-full resize-none font-mono text-xs" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)} className="accent-green w-4 h-4" />
                <span className="text-sm text-white/80">Publish immediately</span>
              </label>
              <div className="flex gap-3 pt-2" style={{ borderTop: '1px solid #2a2a2a' }}>
                <button type="button" onClick={() => setModal(false)} className="flex-1 btn-outline py-2.5 mt-4">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary py-2.5 mt-4 disabled:opacity-60">
                  {saving ? 'Saving...' : editing ? 'Update' : 'Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
