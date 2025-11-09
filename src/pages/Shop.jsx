import React from 'react'
import { products } from '../data/products'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
export default function Shop() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <motion.article whileHover={{ scale: 1.03 }} key={p.id} className="bg-gray-900 rounded overflow-hidden">
            <Link to={`/product/${p.id}`}>
              <div className="aspect-[4/5]"><img src={p.img} alt={p.title} className="w-full h-full object-cover" /></div>
              <div className="p-3 flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-gray-400">One-of-a-kind</div>
                </div>
                <div className="font-bold">₹{p.price.toFixed(2)}</div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
