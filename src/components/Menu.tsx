import React, { useState } from 'react'
import { useFilters } from '../hooks/useFilters'
import type { NewsCategory } from '../types'

interface MenuProps {
 isOpen: boolean
 onClose: () => void
}

export const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
 const { selectedCategory, handleCategoryChange } = useFilters()
 const [showAllCategories, setShowAllCategories] = useState(false)

 if (!isOpen) return null

 // Основные категории (всегда видны)
 const mainCategories: NewsCategory[] = [
   'ALL',
   'SCIENCE',
   'GENERAL',
   'ENTERTAINMENT',
   'TECHNOLOGY',
   'BUSINESS',
   'HEALTH',
   'SPORTS'
 ]

 // Дополнительные категории (показываются по требованию)
 const additionalCategories: NewsCategory[] = [
   'POLITICS',
   'WORLD',
   'ARTS',
   'FASHION',
   'FOOD',
   'TRAVEL',
   'BOOKS'
 ]

 const handleCategoryClick = (category: NewsCategory) => {
   handleCategoryChange(category)
   onClose()
 }

 const toggleShowAll = () => {
   setShowAllCategories(!showAllCategories)
 }

 return (
  <>
   {/* Overlay */}
   <div
    className="fixed inset-0 bg-black bg-opacity-50 z-40"
    onClick={onClose}
   />

   {/* Menu */}
   <div className="fixed w-full left-0 top-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out border-l-4 border-purple-500 border-t border-r border-b border-purple-300 overflow-y-auto">
    <div className="p-6">
     {/* Header */}
     <div className="flex items-center justify-between mb-8">
      <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
      <button
       onClick={onClose}
       className="p-2 hover:bg-gray-100 rounded-md transition-colors"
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
         d="M6 18L18 6M6 6l12 12"
        />
       </svg>
      </button>
     </div>

     {/* Основные категории */}
     <nav className="space-y-2">
      {mainCategories.map((category) => (
       <button
        key={category}
        className={`w-full text-left px-4 py-3 font-medium uppercase tracking-wide  transition-all duration-200 ${
         selectedCategory === category
          ? 'bg-indigo-100   text-blue-700  '
          : 'border-gray-300 text-gray-700 hover:border-purple-300 hover:text-purple-600'
        }`}
        onClick={() => handleCategoryClick(category)}
       >
        {category === 'ALL' ? 'All news' : category}
       </button>
      ))}

      {/* Кнопка "Показать все" */}
      <button
       onClick={toggleShowAll}
       className="w-full text-center px-4 py-3 rounded-lg border-2 border-dashed border-blue-300 text-blue-600 hover:border-blue-500 hover:text-blue-700 transition-all duration-200 font-semibold mt-4"
      >
       {showAllCategories ? 'СHide additional' : 'Show all categories'}
      </button>

      {/* Дополнительные категории */}
      {showAllCategories && (
       <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
         Additional
        </h3>
        {additionalCategories.map((category) => (
         <button
          key={category}
          onClick={() => handleCategoryClick(category)}
          className={`w-full text-left px-4 py-3 rounded-lg border-2 border-dashed transition-all duration-200 uppercase font-semibold text-sm ${
           selectedCategory === category
            ? 'bg-purple-100 border-purple-500 text-purple-700 border-l-4 border-l-purple-500'
            : 'border-gray-300 text-gray-700 hover:border-purple-300 hover:text-purple-600'
          }`}
         >
          {category}
         </button>
        ))}
       </div>
      )}
     </nav>
    </div>
   </div>
  </>
 )
}
