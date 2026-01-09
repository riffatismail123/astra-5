import React from 'react'
import Link from 'next/link'
const Header = () => {
  return (
    <div className="flex items-center justify-between p-6 bg-gray-900 border-b border-gray-800">
 
  <div className="flex items-center gap-8">
    <a href="/" className="flex items-center gap-2 font-medium text-gray-300 hover:text-white transition">
      <span className="text-green-400">◉</span> Home
    </a>
    <a href="/about" className="flex items-center gap-2 font-medium text-gray-300 hover:text-white transition">
      <span className="text-blue-400">⟢</span> About
    </a>
    
    <a href="/contact" className="flex items-center gap-2 font-medium text-gray-300 hover:text-white transition">
      <span className="text-yellow-400">✉</span> Contact
    </a>
  </div>
  
  
  <div className="flex items-center gap-3">
    <div className="h-5 w-5 rounded-full bg-linear-to-r from-blue-500 to-cyan-400"></div>
    <span className="font-bold text-white text-lg tracking-tight">Riffat<span className="text-cyan-400">Ismail</span></span>
  </div>
</div>
  )
}

export default Header