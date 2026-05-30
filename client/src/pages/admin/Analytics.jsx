import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { formatPrice } from '../../data/products'

const salesData = [
  { month: 'Nov', revenue: 680000, orders: 32 },
  { month: 'Dec', revenue: 920000, orders: 45 },
  { month: 'Jan', revenue: 750000, orders: 38 },
  { month: 'Feb', revenue: 870000, orders: 42 },
  { month: 'Mar', revenue: 1074000, orders: 50 },
]

const categoryData = [
  { name: 'Shower Systems', value: 38, color: '#5cb85c' },
  { name: 'Kitchen Sinks', value: 22, color: '#1a2e5a' },
  { name: 'Taps & Mixers', value: 18, color: '#c9a84c' },
  { name: 'Bathroom Acc.', value: 14, color: '#6366f1' },
  { name: 'Toilets', value: 8, color: '#f43f5e' },
]

const topProducts = [
  { name: 'Luxury Rain Shower System', units: 18, revenue: 810000 },
  { name: 'Frameless Shower Enclosure', units: 12, revenue: 936000 },
  { name: 'Premium Kitchen Sink', units: 22, revenue: 407000 },
  { name: 'Digital Shower Mixer', units: 15, revenue: 427500 },
  { name: 'Waterfall Basin Tap', units: 28, revenue: 238000 },
]

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-semibold text-brand-navy text-lg">Analytics & Reports</h2>
        <p className="text-gray-400 text-sm">Business insights at a glance</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Revenue (YTD)', value: 'KSh 4,294,000', change: '+22%' },
          { label: 'Orders (YTD)', value: '207', change: '+15%' },
          { label: 'Avg Order Value', value: 'KSh 20,745', change: '+6%' },
          { label: 'Conversion Rate', value: '3.4%', change: '+0.8%' },
        ].map(({ label, value, change }) => (
          <div key={label} className="card p-4">
            <p className="text-xs text-gray-500 mb-1">{label}</p>
            <p className="font-bold text-brand-navy text-xl">{value}</p>
            <p className="text-xs text-brand-green font-semibold mt-1">↑ {change} vs last period</p>
          </div>
        ))}
      </div>

      {/* Revenue trend */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-5">Monthly Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
            <Tooltip formatter={(v, n) => n === 'revenue' ? [`KSh ${v.toLocaleString()}`, 'Revenue'] : [v, 'Orders']} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
            <Line type="monotone" dataKey="revenue" stroke="#5cb85c" strokeWidth={3} dot={{ fill: '#5cb85c', strokeWidth: 2, r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category breakdown */}
        <div className="card p-5">
          <h3 className="font-semibold text-brand-navy mb-5">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${value}%`} labelLine={false}>
                {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top products */}
        <div className="card p-5">
          <h3 className="font-semibold text-brand-navy mb-4">Top Products by Revenue</h3>
          <div className="space-y-3">
            {topProducts.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="w-5 h-5 bg-brand-navy/10 text-brand-navy text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0">{i+1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-brand-navy truncate">{p.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div className="bg-brand-green h-1.5 rounded-full" style={{ width: `${(p.revenue / topProducts[0].revenue) * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 flex-shrink-0">{p.units} units</span>
                  </div>
                </div>
                <span className="text-sm font-semibold text-brand-navy flex-shrink-0">KSh {(p.revenue/1000).toFixed(0)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
