import React, { useEffect, useRef } from 'react'
import { LoadingSpinner } from './LoadingSpinner'

interface InfiniteScrollProps {
 onLoadMore: () => void
 hasMore: boolean
 isLoading: boolean
 children: React.ReactNode
}

export const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
 onLoadMore,
 hasMore,
 isLoading,
 children,
}) => {
 const observerRef = useRef<HTMLDivElement>(null)

 useEffect(() => {
  const observer = new IntersectionObserver(
   (entries) => {
    const target = entries[0]
    if (target.isIntersecting && hasMore && !isLoading) {
     onLoadMore()
    }
   },
   {
    threshold: 0.1,
    rootMargin: '100px',
   }
  )

  const currentRef = observerRef.current
  if (currentRef) {
   observer.observe(currentRef)
  }

  return () => {
   if (currentRef) {
    observer.unobserve(currentRef)
   }
  }
 }, [onLoadMore, hasMore, isLoading])

 return (
  <div>
   {children}

   {/* Элемент для отслеживания прокрутки */}
   <div ref={observerRef} className="py-8">
    {isLoading && hasMore && (
     <div className="flex flex-col items-center justify-center space-y-3">
      <LoadingSpinner size="sm" />
      <p className="text-gray-500 text-sm">Загрузка предыдущих новостей...</p>
     </div>
    )}
    {!isLoading && hasMore && <div className="h-4"></div>}
    {!hasMore && (
     <div className="text-center">
      <div className="text-gray-400 text-sm">✨ Все новости загружены</div>
     </div>
    )}
   </div>
  </div>
 )
}
