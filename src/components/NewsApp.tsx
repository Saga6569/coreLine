import React, { useMemo } from 'react';
import { useInfiniteNewsRTK } from '../hooks/useInfiniteNewsRTK';
import { Header } from './Header';
import { Footer } from './Footer';
import { NewsGroup } from './NewsGroup';
import { LoadingSpinner } from './LoadingSpinner';
import { InfiniteScroll } from './InfiniteScroll';
import type { NewsArticle } from '../types';

export const NewsApp: React.FC = () => {
  const {
    allNews,
    isLoading,
    error,
    hasMore,
    loadMore
  } = useInfiniteNewsRTK();

  // Группируем новости по дате
  const newsGroups = useMemo(() => {
    const groups: { [key: string]: NewsArticle[] } = {};

    allNews.forEach(article => {
      const date = new Date(article.publishedAt);
      const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(article);
    });

    return Object.entries(groups)
      .sort(([a], [b]) => b.localeCompare(a)) // Сортируем по дате (новые сверху)
      .map(([date, articles]) => ({
        date,
        articles: articles.sort((a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        )
      }));
  }, [allNews]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-2xl mx-auto px-4 py-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            Ошибка загрузки новостей: {(error as { message?: string })?.message || 'Неизвестная ошибка'}
          </div>
        )}

        {isLoading && allNews.length === 0 ? (
          <LoadingSpinner size="lg" />
        ) : (
          <InfiniteScroll
            onLoadMore={loadMore}
            hasMore={hasMore}
            isLoading={isLoading}
          >
            {newsGroups.map((group, index) => (
              <NewsGroup key={`${group.date}-${index}`} group={group} />
            ))}
          </InfiniteScroll>
        )}

      </main>

      <Footer />
    </div>
  );
};