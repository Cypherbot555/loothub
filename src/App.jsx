import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import About from './pages/About'

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen flex bg-black text-white">
      <Sidebar />
      <div className="flex-1 ml-[20rem]">
        <CartDrawer />
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/shop" element={<PageWrapper color="shop"><Shop /></PageWrapper>} />
            <Route path="/product/:id" element={<PageWrapper><Product /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper color="about"><About /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
      </div>
    </div>
  )
}

function PageWrapper({ children, color }) {
  return (
    <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.32 }} className={`min-h-screen p-6 md:p-12 ${color === 'shop' ? 'bg-gradient-to-b from-black/95 to-black' : ''}`}>
      {children}
    </motion.main>
  )
}
