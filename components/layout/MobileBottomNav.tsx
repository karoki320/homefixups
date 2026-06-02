'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiHome, FiGrid, FiShoppingCart, FiUser, FiSearch } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { useState, useEffect } from 'react'

const NAV = [
  { href: '/',        icon: FiHome,        label: 'Home' },
  { href: '/shop',    icon: FiGrid,        label: 'Shop' },
  { href: '/cart',    icon: FiShoppingCart,label: 'Cart' },
  { href: '/account', icon: FiUser,        label: 'Account' },
]

export default function MobileBottomNav() {
  const pathname = usePathname()
  const { itemCount } = useCart()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  // Hide on admin routes
  if (pathname.startsWith('/admin')) return null

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t"
      style={{
        background: 'rgba(10,10,10,0.97)',
        backdropFilter: 'blur(20px)',
        borderColor: '#2a2a2a',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}>
      <div className="flex items-center justify-around px-2 py-2">
        {NAV.map(({ href, icon: Icon, label }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className="relative flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-colors flex-1"
              style={{ color: active ? '#00c896' : 'rgba(255,255,255,0.45)' }}
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {href === '/cart' && mounted && itemCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-green text-obsidian text-[9px] rounded-full flex items-center justify-center font-bold">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-medium">{label}</span>
              {active && (
                <span className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-green" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
