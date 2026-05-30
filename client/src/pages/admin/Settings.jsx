import { useState } from 'react'
import toast from 'react-hot-toast'

export default function AdminSettings() {
  const [general, setGeneral] = useState({
    storeName: 'Homefixups Hardware',
    email: 'info@homefixups.co.ke',
    phone: '0707 156 062',
    phone2: '0713 112 407',
    address: 'Familia Business Center, Mfangano-Luthuli Lane, Nairobi',
    currency: 'KES',
    freeShippingThreshold: 50000,
    deliveryFee: 500,
  })

  const save = () => toast.success('Settings saved successfully')

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="font-semibold text-brand-navy text-lg">Settings</h2>
        <p className="text-gray-400 text-sm">Configure your store settings</p>
      </div>

      {/* General */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-4">General Information</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'Store Name', key: 'storeName' },
            { label: 'Contact Email', key: 'email' },
            { label: 'Phone Number 1', key: 'phone' },
            { label: 'Phone Number 2', key: 'phone2' },
          ].map(({ label, key }) => (
            <div key={key}>
              <label className="text-sm font-medium text-gray-700 mb-1 block">{label}</label>
              <input
                value={general[key]}
                onChange={e => setGeneral(g => ({ ...g, [key]: e.target.value }))}
                className="input-field"
              />
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="text-sm font-medium text-gray-700 mb-1 block">Store Address</label>
            <textarea
              value={general.address}
              onChange={e => setGeneral(g => ({ ...g, address: e.target.value }))}
              rows={2}
              className="input-field resize-none"
            />
          </div>
        </div>
      </div>

      {/* Shipping */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-4">Shipping & Payments</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Delivery Fee (KSh)</label>
            <input type="number" value={general.deliveryFee} onChange={e => setGeneral(g => ({ ...g, deliveryFee: +e.target.value }))} className="input-field" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Free Shipping Threshold (KSh)</label>
            <input type="number" value={general.freeShippingThreshold} onChange={e => setGeneral(g => ({ ...g, freeShippingThreshold: +e.target.value }))} className="input-field" />
          </div>
        </div>
        <div className="mt-4">
          <label className="text-sm font-medium text-gray-700 mb-2 block">Accepted Payment Methods</label>
          <div className="flex flex-wrap gap-3">
            {['M-Pesa', 'Visa', 'Mastercard', 'Bank Transfer'].map(m => (
              <label key={m} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-brand-green w-4 h-4" />
                <span className="text-sm text-gray-700">{m}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Social media */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-4">Social Media Links</h3>
        <div className="space-y-3">
          {[
            { label: 'TikTok', placeholder: '@homefixups_hardware', value: 'https://tiktok.com/@homefixups_hardware' },
            { label: 'Instagram', placeholder: '@homefixups', value: 'https://instagram.com/homefixups' },
            { label: 'YouTube', placeholder: 'YouTube channel URL', value: '' },
            { label: 'X / Twitter', placeholder: 'Twitter/X profile URL', value: '' },
          ].map(({ label, placeholder, value }) => (
            <div key={label} className="grid sm:grid-cols-3 gap-3 items-center">
              <label className="text-sm font-medium text-gray-700">{label}</label>
              <input defaultValue={value} placeholder={placeholder} className="input-field sm:col-span-2" />
            </div>
          ))}
        </div>
      </div>

      {/* Admin accounts */}
      <div className="card p-5">
        <h3 className="font-semibold text-brand-navy mb-4">Administrator Accounts</h3>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-navy rounded-full flex items-center justify-center text-white text-sm font-bold">A</div>
            <div>
              <p className="text-sm font-medium text-brand-navy">Admin User</p>
              <p className="text-xs text-gray-400">admin@homefixups.co.ke</p>
            </div>
          </div>
          <span className="badge bg-brand-green/10 text-brand-green">Admin</span>
        </div>
      </div>

      <button onClick={save} className="btn-primary px-8">Save All Settings</button>
    </div>
  )
}
