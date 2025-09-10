import { useState, useEffect, useCallback, useMemo } from 'react'
import {
 useGetNewsForMonthQuery,
 useGetNewNewsQuery,
} from '../store/api/newsApi'
import { useSelector } from 'react-redux'
import { filterNewsByCategory } from '../utils/newsFilter'
import type { NewsArticle } from '../types'
import type { RootState } from '../store'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { SerializedError } from '@reduxjs/toolkit'

// Утилита для объединения и сортировки новостей
const mergeAndSortNews = (existingNews: NewsArticle[], newNews: NewsArticle[]): NewsArticle[] => {
 const existingIds = new Set(existingNews.map(news => news.id))
 const uniqueNewNews = newNews.filter(news => !existingIds.has(news.id))

 if (uniqueNewNews.length === 0) return existingNews

 return [...existingNews, ...uniqueNewNews].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
 )
}

interface UseInfiniteNewsRTKReturn {
 allNews: NewsArticle[]
 isLoading: boolean
 error: FetchBaseQueryError | SerializedError | null
 hasMore: boolean
 loadMore: () => void
 isRefreshing: boolean
}

export const useInfiniteNewsRTK = (): UseInfiniteNewsRTKReturn => {
 const [allNews, setAllNews] = useState<NewsArticle[]>([])
 const [currentPage, setCurrentPage] = useState({ year: 2025, month: 5 })
 const [isLoadingMore, setIsLoadingMore] = useState(false)
 const selectedCategory = useSelector(
  (state: RootState) => state.filters.selectedCategory
 )

 // Запрос текущей страницы
 const { data: currentPageData, error: currentError } =
  useGetNewsForMonthQuery(currentPage)

 // Запрос новых новостей
 const {
  data: newNewsData,
  isLoading: isLoadingNew,
  error: newError,
 } = useGetNewNewsQuery(
  { year: currentPage.year, month: currentPage.month },
  {
   pollingInterval: 30000, // каждые 30 секунд
  }
 )

// Обновляем все новости при получении данных текущей страницы
useEffect(() => {
 if (currentPageData) {
  setAllNews(prevNews => mergeAndSortNews(prevNews, currentPageData))
  setIsLoadingMore(false)
 }
}, [currentPageData])

// Добавляем новые новости
useEffect(() => {
 if (newNewsData?.length) {
  setAllNews(prevNews => mergeAndSortNews(prevNews, newNewsData))
 }
}, [newNewsData])

// Утилита для получения предыдущего месяца
const getPreviousMonth = (year: number, month: number) => {
 const newMonth = month - 1
 const newYear = newMonth < 1 ? year - 1 : year
 return { year: newYear, month: newMonth < 1 ? 12 : newMonth }
}

// Функция для загрузки следующей страницы
const loadMore = useCallback(() => {
 if (isLoadingMore) return

 setIsLoadingMore(true)
 setCurrentPage(prevPage => getPreviousMonth(prevPage.year, prevPage.month))
}, [isLoadingMore])

 // Фильтруем новости по выбранной категории
 const filteredNews = useMemo(() => {
  return filterNewsByCategory(allNews, selectedCategory)
 }, [allNews, selectedCategory])

// Проверяем, есть ли еще данные для загрузки
const hasMore = useMemo(() => currentPage.year > 2020, [currentPage.year])

 return {
  allNews: filteredNews,
  isLoading: isLoadingMore,
  error: currentError || newError || null,
  hasMore,
  loadMore,
  isRefreshing: isLoadingNew,
 }
}
