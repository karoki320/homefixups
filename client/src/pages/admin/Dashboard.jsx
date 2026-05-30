import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { FiShoppingBag, FiUsers, FiPackage, FiDollarSign, FiArrowUp, FiArrowDown, FiAlertCircle } from 'react-icons/fi'
import { products } from '../../data/products'

// Mock analytics data
const mockSalesData = [
  { date: 'May 24', orders: 4, revenue: 85000 },
  { date: 'May 25', orders: 7, revenue: 142000 },
  { date: 'May 26', orders: 5, revenue: 98000 },
  { date: 'May 27', orders: 9, revenue: 201000 },
  { date: 'May 28', orders: 6, revenue: 125000 },
  { date: 'May 29', orders: 11, revenue: 245000 },
  { date: 'May 30', orders: 8, revenue: 178000 },
]

const mockStats = {
  revenue: { value: 'KSh 1,074,000', change: +18.4, label: 'Total Revenue (30d)' },
  orders: { value: '50', change: +12.5, label: 'Total Orders (30d)' },
  customers: { value: '38', change: +8.2, label: 'New Customers (30d)' },
  products: { value: products.length, change: 0, label: 'Active Products' },
}

const recentOrders = [
  { id: 'HFU-001', customer: 'James Mwangi', total: 45000, status: 'delivered', date: 'Today, 2:15pm' },
  { id: 'HFU-002', customer: 'Sarah Kamau', total: 28500, status: 'processing', date: 'Today, 11:30am' },
  { id: 'HFU-003', customer: 'David Ochieng', total: 18500, status: 'pending', date: 'Yesterday' },
  { id: 'HFU-004', customer: 'Grace Wanjiku', total: 78000, status: 'confirmed', date: 'Yesterday' },
  { id: 'HFU-005', customer: 'Peter Njoroge', total: 9800, status: 'shipped', date: '2 days ago' },
]

const lowStock = products.filter(p => p.stock <= 5)

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

const StatCard = ({ icon: Icon, label, value, change, color }) => (
  <div className="card p-5">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      {change !== 0 && (
        <span className={`flex items-center gap-0.5 text-xs font-semibold ${change > 0 ? 'text-green-600' : 'text-red-500'}`}>
          {change > 0 ? <FiArrowUp className="w-3 h-3" /> : <FiArrowDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </span>
      )}
    </div>
    <p className="font-display text-2xl font-bold text-brand-navy">{value}</p>
    <p className="text-gray-500 text-xs mt-1">{label}</p>
  </div>
)

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FiDollarSign} label={mockStats.revenue.label} value={mockStats.revenue.value} change={mockStats.revenue.change} color="bg-brand-green/10 text-brand-green" />
        <StatCard icon={FiShoppingBag} label={mockStats.orders.label} value={mockStats.orders.value} change={mockStats.orders.change} color="bg-brand-navy/10 text-brand-navy" />
        <StatCard icon={FiUsers} label={mockStats.customers.label} value={mockStats.customers.value} change={mockStats.customers.change} color="bg-purple-100 text-purple-600" />
        <StatCard icon={FiPackage} label={mockStats.products.label} value={mockStats.products.value} change={mockStats.products.change} color="bg-orange-100 text-orange-600" />
      </div>

      {/* Charts */}
      <div className="grid xl:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-brand-navy">Revenue Overview</h3>
            <select className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 text-gray-600 focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mockSalesData} barSize={24}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v) => [`KSh ${v.toLocaleString()}`, 'Revenue']} contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="revenue" fill="#5cb85c" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Low stock alert */}
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-4">
            <FiAlertCircle className="w-4 h-4 text-orange-500" />
            <h3 className="font-semibold text-brand-navy">Low Stock Alert</h3>
          </div>
          {lowStock.length === 0 ? (
            <p className="text-gray-400 text-sm">All products well stocked</p>
          ) : (
            <div className="space-y-3">
              {lowStock.map(p => (
                <div key={p.id} className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-brand-navy truncate">{p.name}</p>
                    <p className="text-xs text-gray-400">{p.sku}</p>
                  </div>
                  <span className={`badge ml-2 flex-shrink-0 ${p.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                    {p.stock === 0 ? 'Out' : `${p.stock} left`}
                  </span>
                </div>
              ))}
            </div>
          )}
          <Link to="/admin/inventory" className="mt-4 text-xs text-brand-green font-semibold hover:underline block">View Inventory →</Link>
        </div>
      </div>

      {/* Recent orders */}
      <div className="card">
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h3 className="font-semibold text-brand-navy">Recent Orders</h3>
          <Link to="/admin/orders" className="text-xs text-brand-green font-semibold hover:underline">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                {['Order', 'Customer', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-sm font-semibold text-brand-navy">{order.id}</td>
                  <td className="px-5 py-3 text-sm text-gray-700">{order.customer}</td>
                  <td className="px-5 py-3 text-sm font-medium text-brand-navy">KSh {order.total.toLocaleString()}</td>
                  <td className="px-5 py-3"><span className={`badge ${statusColors[order.status]}`}>{order.status}</span></td>
                  <td className="px-5 py-3 text-xs text-gray-400">{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
