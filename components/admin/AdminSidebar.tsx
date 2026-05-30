'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  FiHome, FiPackage, FiShoppingBag, FiUsers, FiTag,
  FiFileText, FiSettings, FiLogOut, FiExternalLink, FiLayers,
} from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'

const NAV = [
  { href: '/admin',                    label: 'Dashboard',  icon: FiHome },
  { href: '/admin/products',           label: 'Products',   icon: FiPackage },
  { href: '/admin/orders',             label: 'Orders',     icon: FiShoppingBag },
  { href: '/admin/customers',          label: 'Customers',  icon: FiUsers },
  { href: '/admin/categories',         label: 'Categories', icon: FiLayers },
  { href: '/admin/promotions',         label: 'Promotions', icon: FiTag },
  { href: '/admin/blog',               label: 'Blog',       icon: FiFileText },
  { href: '/admin/settings',           label: 'Settings',   icon: FiSettings },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router   = useRouter()

  const handleSignOut = async () => {
    await createClient().auth.signOut()
    router.push('/')
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-obsidian-light border-r border-obsidian-border flex flex-col z-40">
      {/* Logo */}
      <div className="p-6 border-b border-obsidian-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-green/10 border border-green/30 rounded-lg flex items-center justify-center">
            <span className="text-green font-display font-bold text-lg">H</span>
          </div>
          <div className="leading-none">
            <span className="font-display font-bold text-white block">Homefixups</span>
            <span className="text-green text-[10px] font-semibold tracking-widest uppercase">Admin Panel</span>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === '/admin' ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-green/10 text-green border border-green/30'
                  : 'text-gray-luxury hover:text-white hover:bg-white/5'
              }`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-obsidian-border space-y-1">
        <Link href="/" target="_blank"
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-gray-luxury hover:text-white hover:bg-white/5 transition-all">
          <FiExternalLink className="w-4 h-4" />
          View Store
        </Link>
        <button onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full text-left">
          <FiLogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  )
}
