import React from 'react'
import { products } from '../data/products'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
export default function Home() {
  const featured = products.slice(0, 8)
  return (
    <section>
      <div className="relative h-[55vh] md:h-[72vh] rounded overflow-hidden">
        <img src="https://picsum.photos/seed/hero-loothub/1600/900" alt="hero" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        <div className="relative z-10 p-8 md:p-16 max-w-4xl">
          <h1 className="text-6xl font-extrabold uppercase">LOOTHUB</h1>
          <p className="mt-4 text-gray-300 text-lg">Curated street finds — vintage, deadstock & reworked gear.</p>
        </div>
      </div>
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Featured Picks</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map(p => (
            <motion.article whileHover={{ scale: 1.03 }} key={p.id} className="bg-gray-900 rounded overflow-hidden">
              <Link to={`/product/${p.id}`}>
                <div className="aspect-[4/5]"><img src={p.img} alt={p.title} className="w-full h-full object-cover" /></div>
                <div className="p-3 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{p.title}</div>
                    <div className="text-sm text-gray-400">Vintage / Reworked</div>
                  </div>
                  <div className="font-bold">₹{p.price.toFixed(2)}</div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
