// Основные типы данных
export interface NewsArticle {
 id: string
 title: string
 abstract: string
 source: string
 publishedAt: string
 imageUrl: string | null
 url: string
 section: string
 subsection: string
}

export interface NewsGroup {
 date: string
 articles: NewsArticle[]
}

// Категории новостей
export type NewsCategory =
 | 'ALL'
 | 'GENERAL'
 | 'SCIENCE'
 | 'TECHNOLOGY'
 | 'BUSINESS'
 | 'HEALTH'
 | 'SPORTS'
 | 'POLITICS'
 | 'WORLD'
 | 'ARTS'
 | 'ENTERTAINMENT'
 | 'FASHION'
 | 'FOOD'
 | 'TRAVEL'
 | 'BOOKS'

// New York Times API типы
export interface NYTApiResponse {
 response: {
  docs: NYTApiArticle[]
  meta: {
   hits: number
   offset: number
   time: number
  }
 }
}

export interface NYTApiArticle {
 abstract: string
 web_url: string
 snippet: string
 lead_paragraph: string
 print_section: string
 print_page: string
 source: string
 multimedia: Array<{
  rank: number
  subtype: string
  caption: string | null
  credit: string | null
  type: string
  url: string
  height: number
  width: number
  subType: string
  crop_name: string
  legacy: {
   [key: string]: unknown
  }
 }>
 pub_date: string
 document_type: string
 news_desk: string
 section_name: string
 subsection_name: string
 headline: {
  main: string
  kicker: string | null
  content_kicker: string | null
  print_headline: string | null
  name: string | null
  seo: string | null
  sub: string | null
 }
 keywords: Array<{
  name: string
  value: string
  rank: number
  major: string
 }>
 byline: {
  original: string | null
  person: Array<{
   firstname: string
   middlename: string | null
   lastname: string
   qualifier: string | null
   title: string | null
   role: string
   organization: string
   rank: number
  }>
  organization: string | null
 }
 type_of_material: string
 _id: string
 word_count: number
 uri: string
}
