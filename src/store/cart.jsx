import React, { createContext, useContext, useState, useMemo } from 'react'
const CartContext = createContext(null)
export function CartProvider({ children }) {
  const [items, setItems] = useState([])
  const add = product => {
    setItems(prev => {
      const found = prev.find(p => String(p.id) === String(product.id))
      if (found) return prev.map(p => String(p.id) === String(product.id) ? { ...p, qty: (p.qty || 0) + 1 } : p)
      return [...prev, { ...product, qty: 1 }]
    })
  }
  const updateQty = (id, qty) => {
    const q = Math.max(1, Math.floor(Number(qty) || 1))
    setItems(prev => prev.map(p => String(p.id) === String(id) ? { ...p, qty: q } : p))
  }
  const remove = id => setItems(prev => prev.filter(p => String(p.id) !== String(id)))
  const clear = () => setItems([])
  const subtotal = useMemo(() => items.reduce((s, it) => s + (Number(it.price) || 0) * (it.qty || 0), 0), [items])
  const totalCount = useMemo(() => items.reduce((s, it) => s + (it.qty || 0), 0), [items])
  const value = { items, add, updateQty, remove, clear, subtotal, totalCount }
  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}
export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
