import React from 'react'

export const Footer: React.FC = () => {
 return (
  <footer className="bg-white border-t border-gray-200 px-4 py-8 mt-12">
   <div className="max-w-2xl mx-auto">
    <div className="flex flex-wrap gap-6 mb-4  justify-center items-center ">
     <a
      href="#"
      className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
     >
      Log In
     </a>
     <a
      href="#"
      className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
     >
      About Us
     </a>
     <a
      href="#"
      className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
     >
      Publishers
     </a>
     <a
      href="#"
      className="text-gray-600 hover:text-gray-900 text-sm transition-colors"
     >
      Sitemap
     </a>
    </div>

    <div className="mb-4 flex items-center gap-2 flex-col ">
     <span className="text-gray-600 text-sm">Powered by </span>
     <button className="bg-blue-600 text-white px-0.5 py-0.5  text-sm hover:bg-blue-700 transition-colors flex items-center gap-1 ">
      <span className="text-white text-xl">News</span>
      <span className="bg-white text-blue-600 text-xl px-0.5 py-0.5">API</span>
     </button>
    </div>

    <div className="text-gray-500 text-xs text-center">
     © 2023 Besider. Inspired by Imider
    </div>
   </div>
  </footer>
 )
}
