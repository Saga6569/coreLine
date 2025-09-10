import type { NewsArticle, NewsCategory } from '../types'

// Маппинг категорий NYT на наши категории
const categoryMapping: Record<string, NewsCategory> = {
  'Science': 'SCIENCE',
  'Health': 'HEALTH',
  'Technology': 'TECHNOLOGY',
  'Business': 'BUSINESS',
  'Sports': 'SPORTS',
  'Arts': 'ARTS',
  'Books': 'BOOKS',
  'Food': 'FOOD',
  'Travel': 'TRAVEL',
  'Fashion': 'FASHION',
  'Politics': 'POLITICS',
  'World': 'WORLD',
  'U.S.': 'GENERAL',
  'New York': 'GENERAL',
  'Opinion': 'GENERAL',
  'Magazine': 'ENTERTAINMENT',
  'Style': 'FASHION',
  'Real Estate': 'BUSINESS',
  'Automobiles': 'TECHNOLOGY',
  'Obituaries': 'GENERAL',
  'Corrections': 'GENERAL',
}

// Функция для определения категории статьи
export const getArticleCategory = (article: NewsArticle): NewsCategory => {
  const section = article.section
  const subsection = article.subsection

  // Сначала проверяем subsection
  if (subsection && categoryMapping[subsection]) {
    return categoryMapping[subsection]
  }

  // Затем проверяем section
  if (section && categoryMapping[section]) {
    return categoryMapping[section]
  }

  // По умолчанию - GENERAL
  return 'GENERAL'
}

// Функция для фильтрации новостей по категории
export const filterNewsByCategory = (articles: NewsArticle[], category: NewsCategory): NewsArticle[] => {
  if (category === 'ALL') {
    return articles
  }

  return articles.filter(article => {
    const articleCategory = getArticleCategory(article)
    return articleCategory === category
  })
}
