'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { FiShoppingCart, FiUser, FiSearch, FiMenu, FiX, FiPhone, FiLogOut, FiSettings, FiChevronDown } from 'react-icons/fi'
import { useCart } from '@/context/CartContext'
import { createClient } from '@/lib/supabase/client'
import type { Profile } from '@/types'

const NAV = [
  { label: 'Home',    href: '/' },
  { label: 'Shop',    href: '/shop' },
  { label: 'About',   href: '/about' },
  { label: 'Blog',    href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userOpen, setUserOpen]     = useState(false)
  const [query, setQuery]           = useState('')
  const [profile, setProfile]       = useState<Profile | null>(null)
  const [mounted, setMounted]       = useState(false)
  const { itemCount } = useCart()
  const pathname = usePathname()
  const router   = useRouter()
  const supabase = createClient()

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [pathname])

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        const { data: p } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
        setProfile(p)
      }
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_, session) => {
      if (session?.user) {
        const { data: p } = await supabase.from('profiles').select('*').eq('id', session.user.id).single()
        setProfile(p)
      } else {
        setProfile(null)
      }
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) { router.push(`/shop?search=${encodeURIComponent(query)}`); setQuery('') }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setProfile(null)
    setUserOpen(false)
    router.push('/')
  }

  const isHome = pathname === '/'

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-obsidian border-b border-obsidian-border text-xs py-2">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6 text-gray-luxury">
            <span className="flex items-center gap-1.5">
              <FiPhone className="w-3 h-3 text-green" /> 0707 156 062 / 0713 112 407
            </span>
            <span className="text-obsidian-border">|</span>
            <span className="text-gray-luxury">Familia Business Center, Nairobi</span>
          </div>
          <div className="flex items-center gap-4 text-gray-luxury">
            <a href="https://tiktok.com/@homefixups_hardware" target="_blank" rel="noreferrer"
              className="hover:text-green transition-colors">TikTok</a>
            <a href="https://instagram.com/homefixups" target="_blank" rel="noreferrer"
              className="hover:text-green transition-colors">Instagram</a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-xl border-b border-obsidian-border shadow-luxury'
          : isHome
            ? 'bg-transparent border-b border-white/5'
            : 'bg-obsidian border-b border-obsidian-border'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18 gap-4" style={{ height: '72px' }}>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="relative w-10 h-10">
              <Image src="/images/logo.png" alt="Homefixups Hardware" fill className="object-contain" />
            </div>
            <div className="hidden sm:block leading-none">
              <span className="font-display font-bold text-white text-xl block tracking-tight">Homefixups</span>
              <span className="text-green text-[10px] font-semibold tracking-[0.2em] uppercase">Hardware</span>
            </div>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV.map(n => (
              <Link key={n.href} href={n.href}
                className={`text-sm font-medium tracking-wide transition-colors relative group ${
                  pathname === n.href ? 'text-green' : 'text-white/80 hover:text-white'
                }`}>
                {n.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-green transition-all duration-300 ${
                  pathname === n.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
          </div>

          {/* Search */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 w-56 focus-within:border-green/50 transition-colors">
            <FiSearch className="text-gray-luxury w-4 h-4 flex-shrink-0" />
            <input value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search products..."
              className="bg-transparent text-sm outline-none flex-1 text-white placeholder-gray-luxury" />
          </form>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            <Link href="/cart" className="relative p-2 text-white/80 hover:text-green transition-colors">
              <FiShoppingCart className="w-5 h-5" />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-green text-obsidian text-xs rounded-full flex items-center justify-center font-bold">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {/* User */}
            {profile ? (
              <div className="relative">
                <button onClick={() => setUserOpen(!userOpen)}
                  className="flex items-center gap-1.5 p-1 rounded-full hover:bg-white/5 transition-colors">
                  <div className="w-8 h-8 bg-green/20 border border-green/40 rounded-full flex items-center justify-center text-green text-sm font-bold">
                    {profile.name?.[0]?.toUpperCase()}
                  </div>
                  <FiChevronDown className="w-4 h-4 text-gray-luxury hidden sm:block" />
                </button>
                {userOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-obsidian-mid border border-obsidian-border rounded-xl shadow-luxury py-2 z-50">
                    <div className="px-4 py-3 border-b border-obsidian-border">
                      <p className="text-sm font-semibold text-white">{profile.name}</p>
                      <p className="text-xs text-gray-luxury mt-0.5">{profile.email}</p>
                    </div>
                    <Link href="/account" onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-white/80 hover:text-green hover:bg-white/5 transition-colors">
                      <FiUser className="w-4 h-4" /> My Account
                    </Link>
                    {(profile.role === 'admin' || profile.role === 'staff') && (
                      <Link href="/admin" onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-white/80 hover:text-green hover:bg-white/5 transition-colors">
                        <FiSettings className="w-4 h-4" /> Admin Panel
                      </Link>
                    )}
                    <div className="border-t border-obsidian-border mt-2 pt-1">
                      <button onClick={handleSignOut}
                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors w-full text-left">
                        <FiLogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login"
                className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-green transition-colors">
                <FiUser className="w-5 h-5" /> Sign In
              </Link>
            )}

            {/* Mobile toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-white/80 hover:text-white transition-colors">
              {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-obsidian-border bg-obsidian px-6 py-4 space-y-1">
            <form onSubmit={handleSearch} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 mb-4">
              <FiSearch className="text-gray-luxury w-4 h-4" />
              <input value={query} onChange={e => setQuery(e.target.value)}
                placeholder="Search..." className="bg-transparent text-sm outline-none flex-1 text-white placeholder-gray-luxury" />
            </form>
            {NAV.map(n => (
              <Link key={n.href} href={n.href}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === n.href ? 'bg-green/10 text-green' : 'text-white/80 hover:bg-white/5 hover:text-white'
                }`}>
                {n.label}
              </Link>
            ))}
            {!profile && (
              <Link href="/login" className="block px-4 py-3 rounded-lg text-sm font-medium text-white/80 hover:bg-white/5">
                Sign In
              </Link>
            )}
          </div>
        )}
      </nav>

      {userOpen && <div className="fixed inset-0 z-40" onClick={() => setUserOpen(false)} />}
    </>
  )
}
