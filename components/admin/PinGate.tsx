'use client'

import { useState, useEffect } from 'react'
import { FiLock } from 'react-icons/fi'

const CORRECT_PIN = 'admin2026'
const STORAGE_KEY = 'hfx_admin_pin_ok'

export default function PinGate({ children }: { children: React.ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [pin, setPin]           = useState('')
  const [error, setError]       = useState(false)
  const [mounted, setMounted]   = useState(false)

  useEffect(() => {
    setMounted(true)
    const ok = sessionStorage.getItem(STORAGE_KEY) === '1' || localStorage.getItem(STORAGE_KEY) === '1'
    if (ok) setUnlocked(true)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin === CORRECT_PIN) {
      sessionStorage.setItem(STORAGE_KEY, '1')
      localStorage.setItem(STORAGE_KEY, '1')
      setUnlocked(true)
    } else {
      setError(true)
      setPin('')
      setTimeout(() => setError(false), 800)
    }
  }

  if (!mounted) return null
  if (unlocked) return <>{children}</>

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: '#0a0a0a' }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green/10 border border-green/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiLock className="w-8 h-8 text-green" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">Admin Access</h1>
          <p className="text-gray-luxury text-sm mt-2">Enter your admin PIN to continue</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={pin}
            onChange={e => setPin(e.target.value)}
            placeholder="Enter PIN"
            autoFocus
            className={`input w-full text-center text-xl tracking-widest ${error ? 'border-red-500' : ''}`}
            style={error ? { animation: 'shake 0.4s ease' } : {}}
          />
          <button type="submit" className="btn-primary w-full py-3">
            Unlock
          </button>
        </form>
        {error && <p className="text-red-400 text-sm text-center mt-3">Incorrect PIN. Try again.</p>}
      </div>
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-6px); }
          80%       { transform: translateX(6px); }
        }
      `}</style>
    </div>
  )
}
