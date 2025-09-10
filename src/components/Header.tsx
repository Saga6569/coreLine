import React, { useState } from 'react'
import { Menu } from './Menu'
import { useFilters } from '../hooks/useFilters'

export const Header: React.FC = () => {
 const [isMenuOpen, setIsMenuOpen] = useState(false)
 const { selectedCategory } = useFilters()

 const toggleMenu = () => {
  setIsMenuOpen(!isMenuOpen)
 }

 const closeMenu = () => {
  setIsMenuOpen(false)
 }

 return (
  <>
   <header className="bg-white border-b border-gray-200 px-4 py-4">
    <div className="max-w-2xl mx-auto flex items-center">
     {/* Меню-гамбургер */}
     <button
      onClick={toggleMenu}
      className="mr-4 p-2 hover:bg-gray-100 rounded-md transition-colors"
     >
      <svg
       className="w-6 h-6 text-gray-600"
       fill="none"
       stroke="currentColor"
       viewBox="0 0 24 24"
      >
       <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 6h16M4 12h16M4 18h16"
       />
      </svg>
     </button>

     <h1 className="text-2xl font-bold text-gray-900">BESIDER</h1>

     {/* Индикатор выбранной категории */}
     {selectedCategory !== 'ALL' && (
      <div className="ml-auto">
       <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
        {selectedCategory}
       </span>
      </div>
     )}
    </div>
   </header>

   {/* Меню */}
   <Menu isOpen={isMenuOpen} onClose={closeMenu} />
  </>
 )
}
