import React from 'react'
import { NavLink } from 'react-router-dom'
export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-80 bg-black/95 border-r border-gray-800 p-6 z-50">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold tracking-widest">LOOTHUB</div>
      </div>
      <nav className="mt-8 space-y-2" aria-label="Main navigation">
        <NavLink to="/" end className={({ isActive }) => `block py-2 px-2 rounded ${isActive ? 'text-white bg-gray-800' : 'text-gray-300 hover:text-white'}`}>
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => `block py-2 px-2 rounded ${isActive ? 'text-white bg-gray-800' : 'text-gray-300 hover:text-white'}`}>
          Shop
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => `block py-2 px-2 rounded ${isActive ? 'text-white bg-gray-800' : 'text-gray-300 hover:text-white'}`}>
          About
        </NavLink>
      </nav>
      <div className="mt-8 border-t border-gray-800 pt-6 text-sm text-gray-400">Street thrift — curated finds</div>
    </aside>
  )
}
