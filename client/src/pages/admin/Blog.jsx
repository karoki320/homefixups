import { useState } from 'react'
import { FiPlus, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'
import toast from 'react-hot-toast'

const mockPosts = [
  { id: '1', title: '10 Bathroom Renovation Tips for 2024', slug: 'bathroom-renovation-tips-2024', category: 'Renovation', is_published: true, view_count: 342, created_at: '2024-03-10' },
  { id: '2', title: 'How to Choose the Right Kitchen Sink', slug: 'choose-kitchen-sink', category: 'Kitchen', is_published: true, view_count: 218, created_at: '2024-02-25' },
  { id: '3', title: 'Digital Mixers vs Traditional Taps', slug: 'digital-mixers-vs-taps', category: 'Products', is_published: false, view_count: 0, created_at: '2024-02-10' },
]

export default function AdminBlog() {
  const [posts, setPosts] = useState(mockPosts)

  const togglePublish = (id) => {
    setPosts(p => p.map(post => post.id === id ? { ...post, is_published: !post.is_published } : post))
    toast.success('Post updated')
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-brand-navy text-lg">Blog Posts</h2>
          <p className="text-gray-400 text-sm">{posts.length} posts</p>
        </div>
        <button className="btn-primary flex items-center gap-2"><FiPlus className="w-4 h-4" /> New Post</button>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Title', 'Category', 'Views', 'Status', 'Date', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {posts.map(post => (
                <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-brand-navy max-w-xs truncate">{post.title}</td>
                  <td className="px-4 py-3"><span className="badge bg-gray-100 text-gray-600">{post.category}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-600">{post.view_count.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => togglePublish(post.id)} className={`badge cursor-pointer ${post.is_published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {post.is_published ? 'Published' : 'Draft'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-400">{post.created_at}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-gray-400 hover:text-brand-green transition-colors"><FiEye className="w-4 h-4" /></button>
                      <button className="p-1.5 text-gray-400 hover:text-brand-navy transition-colors"><FiEdit2 className="w-4 h-4" /></button>
                      <button onClick={() => { setPosts(p => p.filter(pp => pp.id !== post.id)); toast.success('Post deleted') }} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                        <FiTrash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
