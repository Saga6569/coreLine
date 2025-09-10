# Миграция на RTK Query

## Что изменилось

### ✅ Установленные зависимости
- `@reduxjs/toolkit` - Redux Toolkit с RTK Query
- `react-redux` - React интеграция с Redux

### ✅ Удаленные зависимости
- `@tanstack/react-query` - заменен на RTK Query

### ✅ Новая структура

```
src/
├── store/
│   ├── index.ts              # Redux store
│   └── api/
│       └── newsApi.ts        # RTK Query API slice
├── providers/
│   └── ReduxProvider.tsx     # Redux Provider
└── hooks/
    └── useInfiniteNewsRTK.ts # Хук для бесконечной прокрутки
```

## Преимущества RTK Query

### 🚀 Автоматическое кэширование
```typescript
// Данные автоматически кэшируются по ключу
const { data } = useGetNewsForMonthQuery({ year: 2025, month: 5 })
```

### 🔄 Автоматическая синхронизация
```typescript
// Автоматически перезапрашивает каждые 30 секунд
const { data } = useGetNewNewsQuery(params, {
  pollingInterval: 30000
})
```

### 🏷️ Система тегов
```typescript
// Автоматически инвалидирует связанные данные
providesTags: (result, error, { year, month }) => [
  { type: 'News', id: `${year}-${month}` }
]
```

### 🛠️ Redux DevTools
- Полная интеграция с Redux DevTools
- Отслеживание всех запросов и кэша
- Time-travel debugging

## Как работает

### 1. API Slice (`newsApi.ts`)
- Определяет endpoints для запросов
- Автоматически генерирует хуки
- Управляет кэшированием и тегами

### 2. Store (`store/index.ts`)
- Настраивает Redux store
- Подключает RTK Query middleware
- Экспортирует типы

### 3. Хук (`useInfiniteNewsRTK.ts`)
- Использует RTK Query хуки
- Управляет состоянием бесконечной прокрутки
- Обрабатывает автообновление

### 4. Компонент (`NewsApp.tsx`)
- Использует новый хук
- Группирует новости по дате
- Отображает состояние загрузки

## Команды

```bash
# Запуск в режиме разработки
npm run dev

# Сборка проекта
npm run build

# Линтинг
npm run lint
```

## DevTools

1. Установите Redux DevTools Extension в браузере
2. Откройте DevTools
3. Перейдите на вкладку "Redux"
4. Увидите все RTK Query запросы и кэш

## Следующие шаги

- [ ] Добавить оптимистичные обновления
- [ ] Реализовать мутации для избранного
- [ ] Добавить офлайн поддержку
- [ ] Настроить prefetching
