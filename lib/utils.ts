export const formatPrice = (amount: number) =>
  `KSh ${amount.toLocaleString('en-KE')}`

export const getDiscount = (price: number, original: number | null) =>
  original ? Math.round(((original - price) / original) * 100) : 0

export const slugify = (str: string) =>
  str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export const generateOrderNumber = () =>
  `HFU-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`
