import React from 'react'
import type { NewsGroup as NewsGroupType } from '../types'
import { NewsCard } from './NewsCard'
import { useDateFormatter } from '../hooks/useDateFormatter'

// Компонент для отображения группы новостей
interface NewsGroupProps {
 group: NewsGroupType
}

export const NewsGroup: React.FC<NewsGroupProps> = ({ group }) => {
 const { formatDate } = useDateFormatter()

 const formattedDate = formatDate(group.date)

 return (
  <div className="mb-6">
   {/* Заголовок даты */}
   <h2 className="text-xl font-bold mb-4 border-b-2 border-blue-200 pb-2">
    News for {formattedDate}
   </h2>

   {/* Список новостей */}
   <div>
    {group.articles.map((article, index) => (
     <NewsCard key={`${article.id}-${index}`} article={article} />
    ))}
   </div>
  </div>
 )
}
