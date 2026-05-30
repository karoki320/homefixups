import { FiShoppingBag, FiPackage, FiUsers, FiDollarSign, FiTrendingUp, FiClock } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/server'
import { formatPrice } from '@/lib/utils'

async function getStats() {
  const supabase = createClient()
  const [
    { count: totalOrders },
    { count: totalProducts },
    { count: totalCustomers },
    { data: revenueData },
    { data: recentOrders },
    { data: lowStock },
  ] = await Promise.all([
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('products').select('*', { count: 'exact', head: true }).eq('is_active', true),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
    supabase.from('orders').select('total').eq('payment_status', 'paid'),
    supabase.from('orders').select('*, profiles(name)').order('created_at', { ascending: false }).limit(8),
    supabase.from('products').select('id,name,stock,price').gt('stock', 0).lte('stock', 5).order('stock').limit(5),
  ])
  const totalRevenue = (revenueData ?? []).reduce((s: number, o: any) => s + o.total, 0)
  return { totalOrders, totalProducts, totalCustomers, totalRevenue, recentOrders, lowStock }
}

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  confirmed:  'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  processing: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  shipped:    'bg-purple-500/10 text-purple-400 border border-purple-500/20',
  delivered:  'bg-green-500/10 text-green-400 border border-green-500/20',
  cancelled:  'bg-red-500/10 text-red-400 border border-red-500/20',
}

const card = { background: '#1a1a1a', border: '1px solid #2a2a2a' }
const divBorder = { borderColor: '#2a2a2a' }

export default async function AdminDashboard() {
  const { totalOrders, totalProducts, totalCustomers, totalRevenue, recentOrders, lowStock } = await getStats()

  const STATS = [
    { label: 'Total Revenue',   value: formatPrice(totalRevenue), icon: FiDollarSign,  color: 'text-green',       bg: 'bg-green/10 border border-green/20' },
    { label: 'Total Orders',    value: totalOrders ?? 0,          icon: FiShoppingBag, color: 'text-blue-400',    bg: 'bg-blue-500/10 border border-blue-500/20' },
    { label: 'Active Products', value: totalProducts ?? 0,        icon: FiPackage,     color: 'text-purple-400',  bg: 'bg-purple-500/10 border border-purple-500/20' },
    { label: 'Customers',       value: totalCustomers ?? 0,       icon: FiUsers,       color: 'text-orange-400',  bg: 'bg-orange-500/10 border border-orange-500/20' },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-gray-luxury text-sm mt-0.5">Welcome to Homefixups Admin</p>
        </div>
        <div className="text-sm text-gray-luxury flex items-center gap-1.5">
          <FiClock className="w-4 h-4" />
          {new Date().toLocaleDateString('en-KE', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {STATS.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="rounded-2xl p-6" style={card}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <FiTrendingUp className="w-4 h-4 text-green" />
            </div>
            <p className="text-2xl font-bold text-white mb-1">{value}</p>
            <p className="text-sm text-gray-luxury">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 rounded-2xl" style={card}>
          <div className="flex items-center justify-between p-6 border-b" style={divBorder}>
            <h2 className="font-semibold text-white">Recent Orders</h2>
            <a href="/admin/orders" className="text-sm text-green hover:text-green-light transition-colors">View all</a>
          </div>
          <div>
            {(recentOrders ?? []).map((order: any, idx: number) => (
              <div key={order.id} className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: idx < (recentOrders?.length ?? 0) - 1 ? '1px solid #2a2a2a' : 'none' }}>
                <div>
                  <p className="font-medium text-white text-sm">{order.order_number}</p>
                  <p className="text-xs text-gray-luxury mt-0.5">{order.profiles?.name ?? 'Guest'} · {new Date(order.created_at).toLocaleDateString('en-KE')}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${STATUS_COLORS[order.status] ?? 'bg-white/5 text-gray-luxury'}`}>{order.status}</span>
                  <span className="font-semibold text-sm text-white">{formatPrice(order.total)}</span>
                </div>
              </div>
            ))}
            {(!recentOrders || recentOrders.length === 0) && (
              <p className="text-gray-luxury text-sm text-center py-10">No orders yet</p>
            )}
          </div>
        </div>

        <div className="rounded-2xl" style={card}>
          <div className="flex items-center justify-between p-6 border-b" style={divBorder}>
            <h2 className="font-semibold text-white">Low Stock Alert</h2>
            <a href="/admin/products" className="text-sm text-green hover:text-green-light transition-colors">Manage</a>
          </div>
          <div>
            {(lowStock ?? []).map((p: any, idx: number) => (
              <div key={p.id} className="flex items-center justify-between px-6 py-4"
                style={{ borderBottom: idx < (lowStock?.length ?? 0) - 1 ? '1px solid #2a2a2a' : 'none' }}>
                <div>
                  <p className="font-medium text-white text-sm line-clamp-1">{p.name}</p>
                  <p className="text-xs text-gray-luxury mt-0.5">{formatPrice(p.price)}</p>
                </div>
                <span className="badge bg-orange-500/10 text-orange-400 border border-orange-500/20">{p.stock} left</span>
              </div>
            ))}
            {(!lowStock || lowStock.length === 0) && (
              <p className="text-gray-luxury text-sm text-center py-10">All products well stocked</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
