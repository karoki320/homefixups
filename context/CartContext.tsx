'use client'

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'
import toast from 'react-hot-toast'
import type { CartItem, Product } from '@/types'

type State = { items: CartItem[] }
type Action =
  | { type: 'ADD'; product: Product; qty?: number }
  | { type: 'REMOVE'; id: string }
  | { type: 'UPDATE'; id: string; qty: number }
  | { type: 'CLEAR' }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD': {
      const existing = state.items.find(i => i.product.id === action.product.id)
      if (existing) {
        return { items: state.items.map(i => i.product.id === action.product.id ? { ...i, quantity: i.quantity + (action.qty ?? 1) } : i) }
      }
      return { items: [...state.items, { product: action.product, quantity: action.qty ?? 1 }] }
    }
    case 'REMOVE':
      return { items: state.items.filter(i => i.product.id !== action.id) }
    case 'UPDATE':
      if (action.qty < 1) return { items: state.items.filter(i => i.product.id !== action.id) }
      return { items: state.items.map(i => i.product.id === action.id ? { ...i, quantity: action.qty } : i) }
    case 'CLEAR':
      return { items: [] }
    default:
      return state
  }
}

const CartContext = createContext<{
  items: CartItem[]
  addItem: (product: Product, qty?: number) => void
  removeItem: (id: string) => void
  updateQty: (id: string, qty: number) => void
  clearCart: () => void
  itemCount: number
  subtotal: number
  isInCart: (id: string) => boolean
} | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] }, init => {
    if (typeof window === 'undefined') return init
    try {
      const saved = localStorage.getItem('hfu_cart')
      return saved ? JSON.parse(saved) : init
    } catch { return init }
  })

  useEffect(() => {
    localStorage.setItem('hfu_cart', JSON.stringify(state))
  }, [state])

  const addItem = (product: Product, qty = 1) => {
    dispatch({ type: 'ADD', product, qty })
    toast.success(`${product.name} added to cart`, { style: { background: '#1a2e5a', color: '#fff' } })
  }
  const removeItem = (id: string) => dispatch({ type: 'REMOVE', id })
  const updateQty  = (id: string, qty: number) => dispatch({ type: 'UPDATE', id, qty })
  const clearCart  = () => dispatch({ type: 'CLEAR' })
  const itemCount  = state.items.reduce((a, i) => a + i.quantity, 0)
  const subtotal   = state.items.reduce((a, i) => a + i.product.price * i.quantity, 0)
  const isInCart   = (id: string) => state.items.some(i => i.product.id === id)

  return (
    <CartContext.Provider value={{ items: state.items, addItem, removeItem, updateQty, clearCart, itemCount, subtotal, isInCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
