'use client'

import { useState, useEffect } from 'react'
import { FiSave, FiUser, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { createClient } from '@/lib/supabase/client'
import toast from 'react-hot-toast'
import type { Profile } from '@/types'

export default function AdminSettingsPage() {
  const [profile, setProfile]   = useState<Profile | null>(null)
  const [name, setName]         = useState('')
  const [phone, setPhone]       = useState('')
  const [saving, setSaving]     = useState(false)
  const [newPass, setNewPass]   = useState('')
  const [showPass, setShowPass] = useState(false)
  const [passLoading, setPassLoading] = useState(false)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(async ({ data }) => {
      if (data.user) {
        const { data: p } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()
        setProfile(p)
        setName(p?.name ?? '')
        setPhone(p?.phone ?? '')
      }
    })
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile) return
    setSaving(true)
    const { error } = await createClient().from('profiles').update({ name, phone }).eq('id', profile.id)
    if (error) toast.error('Failed to update')
    else toast.success('Profile updated!')
    setSaving(false)
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (newPass.length < 6) return toast.error('Password must be at least 6 characters')
    setPassLoading(true)
    const { error } = await createClient().auth.updateUser({ password: newPass })
    if (error) toast.error(error.message)
    else { toast.success('Password changed!'); setNewPass('') }
    setPassLoading(false)
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-luxury text-sm">Manage your admin account</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 max-w-3xl">
        {/* Profile */}
        <div className="rounded-2xl p-6" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-navy/10 rounded-xl flex items-center justify-center">
              <FiUser className="w-5 h-5 text-white" />
            </div>
            <h2 className="font-semibold text-white">Profile</h2>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="input w-full" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5">Phone</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="input w-full" />
            </div>
            <button type="submit" disabled={saving} className="btn-primary w-full py-2.5 flex items-center justify-center gap-2 disabled:opacity-60">
              <FiSave className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>

        {/* Password */}
        <div className="rounded-2xl p-6" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <FiLock className="w-5 h-5 text-orange-600" />
            </div>
            <h2 className="font-semibold text-white">Change Password</h2>
          </div>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-luxury uppercase tracking-wider mb-1.5">New Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={newPass} onChange={e => setNewPass(e.target.value)}
                  className="input w-full pr-10" placeholder="Min. 6 characters" minLength={6} required />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-luxury">
                  {showPass ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={passLoading} className="btn-primary w-full py-2.5 disabled:opacity-60">
              {passLoading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>

        {/* Store info */}
        <div className="lg:col-span-2 rounded-2xl p-6" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
          <h2 className="font-semibold text-white mb-4">Store Information</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            {[
              ['Store Name', 'Homefixups Hardware'],
              ['Location', 'Nairobi, Kenya'],
              ['Currency', 'KES (Kenyan Shilling)'],
              ['Phone', '0707 156 062 / 0726 395 577'],
              ['Email', 'Homefixupshardware@gmail.com'],
              ['Address', 'Familia Business Center, Mfangano-Luthuli Lane'],
            ].map(([label, value]) => (
              <div key={label} className="p-4 bg-white/5 rounded-xl">
                <p className="text-xs text-gray-luxury uppercase tracking-wide mb-1">{label}</p>
                <p className="font-medium text-white">{value}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-luxury mt-4">To update store information, edit the relevant component files or contact your developer.</p>
        </div>
      </div>
    </div>
  )
}
