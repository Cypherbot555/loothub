import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../store/cart'
export default function CartDrawer() {
  const { items, updateQty, remove, subtotal, totalCount, clear } = useCart()
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="fixed top-6 right-6 z-60 hidden md:block">
        <button type="button" onClick={() => setOpen(o => !o)} className="bg-white text-black px-4 py-2 rounded-full font-semibold">Cart ({totalCount})</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.aside initial={{ x: 320, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 320, opacity: 0 }} transition={{ type: 'spring', stiffness: 300 }} className="fixed inset-y-0 right-0 z-50 w-full md:w-96 bg-black/96 border-l border-gray-800 p-6 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Your Cart</h3>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setOpen(false)}>Close</button>
                {items.length > 0 && <button type="button" onClick={() => clear()} className="text-sm text-red-400">Clear</button>}
              </div>
            </div>
            {items.length === 0 ? (
              <div className="mt-12 text-center text-gray-400">Cart is empty.</div>
            ) : (
              <div className="mt-6 space-y-4">
                {items.map(it => (
                  <div key={it.id} className="flex items-center gap-3">
                    <img src={it.img} alt={it.title} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <div className="font-semibold">{it.title}</div>
                      <div className="text-sm text-gray-400">₹{Number(it.price).toFixed(2)} • Qty</div>
                      <div className="mt-2 flex items-center gap-2">
                        <button type="button" onClick={() => updateQty(it.id, (it.qty || 1) - 1)} className="px-2 py-1 border rounded">-</button>
                        <input type="number" min="1" value={it.qty || 1} onChange={e => updateQty(it.id, e.target.value)} className="w-12 text-center bg-transparent" />
                        <button type="button" onClick={() => updateQty(it.id, (it.qty || 1) + 1)} className="px-2 py-1 border rounded">+</button>
                        <button type="button" onClick={() => remove(it.id)} className="ml-auto text-sm text-red-500">Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="border-t border-gray-800 pt-4">
                  <div className="flex items-center justify-between text-gray-300">
                    <div>Subtotal</div>
                    <div className="font-bold">₹{subtotal.toFixed(2)}</div>
                  </div>
                  <div className="mt-4">
                    <button type="button" className="w-full py-3 bg-white text-black rounded font-semibold">Proceed to Checkout</button>
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
