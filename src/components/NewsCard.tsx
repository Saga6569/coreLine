import React from 'react'
import type { NewsArticle } from '../types'
import { useDateFormatter } from '../hooks/useDateFormatter'

// Компонент для отображения одной новости
interface NewsCardProps {
 article: NewsArticle
}

export const NewsCard: React.FC<NewsCardProps> = ({ article }) => {
 const { formatDateTime } = useDateFormatter()

 const handleClick = () => {
  if (article.url) {
   // Открываем ссылку в новой вкладке
   window.open(article.url, '_blank', 'noopener,noreferrer')
  }
 }

 return (
  <div
   className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer mb-3"
   onClick={handleClick}
  >
   {/* Изображение */}
   <div className="flex-shrink-0">
    {article.imageUrl ? (
     <img
      src={article.imageUrl}
      alt={article.title}
      className="w-16 h-16 object-cover rounded"
     />
    ) : (
     <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
      <svg
       className="w-8 h-8 text-gray-400"
       fill="none"
       stroke="currentColor"
       viewBox="0 0 24 24"
      >
       <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
       />
      </svg>
     </div>
    )}
   </div>

   {/* Контент */}
   <div className="flex-1 min-w-0">
    {/* Источник */}
    <div className="text-blue-600 text-sm font-medium mb-1">
     {article.source}
    </div>

    {/* Заголовок */}
    <h3 className="text-gray-900 text-sm leading-5 mb-1">{article.title}</h3>

    {/* Дата и время */}
    <div className="text-gray-500 text-xs">
     {formatDateTime(article.publishedAt)}
    </div>
   </div>
  </div>
 )
}
