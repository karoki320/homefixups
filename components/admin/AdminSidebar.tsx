'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import {
  FiHome, FiPackage, FiShoppingBag, FiUsers, FiTag,
  FiFileText, FiSettings, FiLogOut, FiExternalLink, FiLayers,
  FiMenu, FiX,
} from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'

const NAV = [
  { href: '/admin',            label: 'Dashboard',  icon: FiHome },
  { href: '/admin/products',   label: 'Products',   icon: FiPackage },
  { href: '/admin/orders',     label: 'Orders',     icon: FiShoppingBag },
  { href: '/admin/customers',  label: 'Customers',  icon: FiUsers },
  { href: '/admin/categories', label: 'Categories', icon: FiLayers },
  { href: '/admin/promotions', label: 'Promotions', icon: FiTag },
  { href: '/admin/blog',       label: 'Blog',       icon: FiFileText },
  { href: '/admin/settings',   label: 'Settings',   icon: FiSettings },
]

function NavContent({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()
  const router   = useRouter()

  const handleSignOut = async () => {
    await createClient().auth.signOut()
    router.push('/')
  }

  return (
    <>
      {/* Logo */}
      <div className="p-5 border-b border-obsidian-border flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={onClose}>
          <div className="w-9 h-9 bg-green/10 border border-green/30 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-green font-display font-bold text-lg">H</span>
          </div>
          <div className="leading-none">
            <span className="font-display font-bold text-white block">Homefixups</span>
            <span className="text-green text-[10px] font-semibold tracking-widest uppercase">Admin Panel</span>
          </div>
        </Link>
        {onClose && (
          <button onClick={onClose} className="p-2 text-gray-luxury hover:text-white lg:hidden">
            <FiX className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === '/admin' ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href} onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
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
        <Link href="/" target="_blank" onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-luxury hover:text-white hover:bg-white/5 transition-all">
          <FiExternalLink className="w-4 h-4" />
          View Store
        </Link>
        <button onClick={handleSignOut}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all w-full text-left">
          <FiLogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </>
  )
}

export default function AdminSidebar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Close on route change
  useEffect(() => { setOpen(false) }, [pathname])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 h-14"
        style={{ background: 'rgba(10,10,10,0.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #2a2a2a' }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-green/10 border border-green/30 rounded-lg flex items-center justify-center">
            <span className="text-green font-display font-bold">H</span>
          </div>
          <span className="font-display font-bold text-white text-sm">Admin</span>
        </div>
        <button onClick={() => setOpen(true)}
          className="p-2 text-gray-luxury hover:text-white" style={{ minHeight: '44px', minWidth: '44px' }}>
          <FiMenu className="w-5 h-5" />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-obsidian-light border-r border-obsidian-border flex-col z-40">
        <NavContent />
      </aside>

      {/* Mobile overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] h-full flex flex-col z-10"
            style={{ background: '#111111', borderRight: '1px solid #2a2a2a' }}>
            <NavContent onClose={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  )
}
