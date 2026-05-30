'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const CORRECT_PIN = 'admin2026'
const STORAGE_KEY = 'hfx_admin_pin_ok'

export default function PinGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [pin, setPin]           = useState('')
  const [error, setError]       = useState('')
  const [shake, setShake]       = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Check sessionStorage (tab) or localStorage (browser)
    const ok = sessionStorage.getItem(STORAGE_KEY) === '1' || localStorage.getItem(STORAGE_KEY) === '1'
    if (ok) setUnlocked(true)
    setChecking(false)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin === CORRECT_PIN) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      localStorage.setItem(STORAGE_KEY, '1')
      setUnlocked(true)
    } else {
      setError('Incorrect PIN. Try again.')
      setShake(true)
      setPin('')
      setTimeout(() => setShake(false), 600)
    }
  }

  if (checking) return null
  if (unlocked) return <>{children}</>

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative w-14 h-14 mb-4">
            <Image src="/images/logo.png" alt="Homefixups" fill className="object-contain" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">Admin Access</h1>
          <p className="text-gray-luxury text-sm mt-1">Enter your PIN to continue</p>
        </div>

        <form onSubmit={handleSubmit}
          className={`glass rounded-2xl p-8 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-gray-luxury uppercase tracking-widest mb-3">
              Admin PIN
            </label>
            <input
              type="password"
              value={pin}
              onChange={e => { setPin(e.target.value); setError('') }}
              placeholder="••••••••••"
              autoFocus
              className="input w-full text-center text-xl tracking-widest"
              autoComplete="off"
            />
            {error && (
              <p className="text-red-400 text-xs mt-2 text-center">{error}</p>
            )}
          </div>
          <button type="submit" className="btn-primary w-full py-3 text-base">
            Unlock Dashboard
          </button>
        </form>

        <p className="text-center text-xs text-gray-luxury mt-6">
          Homefixups Hardware — Admin Panel
        </p>
      </div>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  )
}
