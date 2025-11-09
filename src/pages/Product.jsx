import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../store/cart'
import { motion } from 'framer-motion'
export default function Product() {
  const { id } = useParams()
  const item = products.find(p => p.id === id)
  const { add } = useCart()
  if (!item) return <div>Product not found</div>
  const related = products.filter(p => p.id !== id).slice(0, 4)
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <img src={item.img} alt={item.title} className="w-full rounded" />
      </div>
      <div>
        <h1 className="text-3xl font-bold">{item.title}</h1>
        <div className="mt-4 text-gray-400">₹{item.price.toFixed(2)}</div>
        <p className="mt-6 text-gray-300">{item.description}</p>
        <div className="mt-6 flex gap-4">
          <button type="button" onClick={() => add(item)} className="px-5 py-3 bg-white text-black rounded font-semibold">Add to cart</button>
        </div>
        <div className="mt-12">
          <h3 className="font-semibold mb-4">You may also like</h3>
          <div className="grid grid-cols-2 gap-4">
            {related.map(r => (
              <motion.div key={r.id} whileHover={{ scale: 1.02 }} className="bg-gray-900 rounded overflow-hidden">
                <img src={r.img} alt={r.title} className="w-full h-28 object-cover" />
                <div className="p-2 flex items-center justify-between">
                  <div className="text-sm">{r.title}</div>
                  <div className="font-bold">₹{r.price.toFixed(2)}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
