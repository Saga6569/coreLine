import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_CONFIG } from '../../config/api'
import type { NYTApiArticle, NYTApiResponse, NewsArticle } from '../../types'

// RTK Query API slice для новостей
export const newsApi = createApi({
 reducerPath: 'newsApi',
 baseQuery: fetchBaseQuery({
  baseUrl: API_CONFIG.BASE_URL,
  prepareHeaders: (headers) => {
   headers.set('Accept', 'application/json')
   return headers
  },
 }),
 tagTypes: ['News'],
 endpoints: (builder) => ({
  // Получение новостей за конкретный месяц
  getNewsForMonth: builder.query<
   NewsArticle[],
   { year: number; month: number }
  >({
   query: ({ year, month }) => ({
    url: `${API_CONFIG.ENDPOINTS.ARCHIVE}/${year}/${month}.json`,
    params: {
     'api-key': API_CONFIG.API_KEY,
    },
   }),
   transformResponse: (response: NYTApiResponse): NewsArticle[] => {
    if (!response.response?.docs) {
     return []
    }

    return response.response.docs.map((article) => ({
     id: article._id,
     title: article.headline?.main || 'Без заголовка',
     abstract: article.abstract || 'Без описания',
     url: article.web_url,
     publishedAt: article.pub_date,
     imageUrl: getImageUrl(article),
     source: article.source || 'New York Times',
     section: article.section_name || 'Общие',
     subsection: article.subsection_name || '',
    }))
   },
   providesTags: (_, __, { year, month }) => [
    { type: 'News', id: `${year}-${month}` },
   ],
  }),

  // Получение новых новостей (для автообновления)
  getNewNews: builder.query<NewsArticle[], { year: number; month: number }>({
   query: ({ year, month }) => ({
    url: `${API_CONFIG.ENDPOINTS.ARCHIVE}/${year}/${month}.json`,
    params: {
     'api-key': API_CONFIG.API_KEY,
    },
   }),
   transformResponse: (response: NYTApiResponse): NewsArticle[] => {
    if (!response.response?.docs) {
     return []
    }

    return response.response.docs.map((article) => ({
     id: article._id,
     title: article.headline?.main || 'Без заголовка',
     abstract: article.abstract || 'Без описания',
     url: article.web_url,
     publishedAt: article.pub_date,
     imageUrl: getImageUrl(article),
     source: article.source || 'New York Times',
     section: article.section_name || 'Общие',
     subsection: article.subsection_name || '',
    }))
   },
   providesTags: (_, __, { year, month }) => [
    { type: 'News', id: `${year}-${month}-new` },
   ],
  }),
 }),
})

// Экспорт хуков
export const { useGetNewsForMonthQuery, useGetNewNewsQuery } = newsApi

function getImageUrl(article: NYTApiArticle): string | null {
 if (article.multimedia && article.multimedia.length > 0) {
  const image = article.multimedia.find(
   (media: NYTApiArticle['multimedia'][number]) => media.type === 'image'
  )
  if (image && image.url) {
   const fullUrl = `https://www.nytimes.com/${image.url}`
   return fullUrl
  }
 }

 return null
}
