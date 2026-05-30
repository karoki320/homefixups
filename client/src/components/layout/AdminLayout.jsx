import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FiGrid, FiPackage, FiShoppingBag, FiUsers, FiBarChart2,
  FiTag, FiSettings, FiFileText, FiLogOut, FiMenu, FiX,
  FiBox, FiBell, FiChevronRight
} from 'react-icons/fi'

const navItems = [
  { label: 'Dashboard', path: '/admin', icon: FiGrid },
  { label: 'Products', path: '/admin/products', icon: FiPackage },
  { label: 'Orders', path: '/admin/orders', icon: FiShoppingBag },
  { label: 'Customers', path: '/admin/customers', icon: FiUsers },
  { label: 'Inventory', path: '/admin/inventory', icon: FiBox },
  { label: 'Analytics', path: '/admin/analytics', icon: FiBarChart2 },
  { label: 'Promotions', path: '/admin/promotions', icon: FiTag },
  { label: 'Blog', path: '/admin/blog', icon: FiFileText },
  { label: 'Settings', path: '/admin/settings', icon: FiSettings },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { user, logout } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/login') }

  const isActive = (path) =>
    path === '/admin' ? pathname === '/admin' : pathname.startsWith(path)

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-brand-navy flex flex-col transition-all duration-300 flex-shrink-0`}>
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
          {sidebarOpen && (
            <Link to="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold">H</span>
              </div>
              <span className="text-white font-semibold text-sm">Admin Panel</span>
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white/60 hover:text-white transition-colors p-1"
          >
            {sidebarOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 admin-scroll overflow-y-auto">
          {navItems.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              title={!sidebarOpen ? label : undefined}
              className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all duration-150 mb-0.5 group ${
                isActive(path)
                  ? 'bg-brand-green text-white'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
              {sidebarOpen && isActive(path) && <FiChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          ))}
        </nav>

        {/* Bottom: user + logout */}
        <div className="border-t border-white/10 p-4">
          {sidebarOpen ? (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{user?.name}</p>
                <p className="text-white/50 text-xs truncate">{user?.email}</p>
              </div>
              <button onClick={handleLogout} className="text-white/50 hover:text-red-400 transition-colors" title="Sign out">
                <FiLogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={handleLogout} className="text-white/50 hover:text-red-400 transition-colors w-full flex justify-center" title="Sign out">
              <FiLogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-brand-navy capitalize">
              {pathname === '/admin' ? 'Dashboard' : pathname.split('/').pop()?.replace('-', ' ')}
            </h1>
            <p className="text-xs text-gray-400">Homefixups Hardware Admin</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-500 hover:text-brand-navy transition-colors">
              <FiBell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-green rounded-full"></span>
            </button>
            <Link to="/" target="_blank" className="text-xs text-gray-500 hover:text-brand-green transition-colors border border-gray-200 rounded-lg px-3 py-1.5">
              View Store ↗
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto admin-scroll p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
