# Alif Недвижимость — Frontend

Платформа для покупки и продажи недвижимости.

## Технологии

- React 19 + TypeScript
- Vite
- React Router v7
- Redux Toolkit
- Axios
- Tailwind CSS v4

## Начало работы

```bash
npm install
cp .env.example .env
npm run dev
```

## Переменные окружения

| Переменная     | Описание           | По умолчанию               |
|----------------|--------------------|-----------------------------|
| `VITE_API_URL` | URL бэкенд API     | `http://localhost:8080/api` |

## Структура проекта

```
src/
├── api/          # API-клиенты (Axios)
├── components/   # UI-компоненты по модулям
│   ├── admin/    # Управление модераторами
│   ├── auth/     # Авторизация
│   ├── filters/  # Фильтрация и поиск
│   ├── layout/   # Header, Footer, Layout
│   ├── moderation/ # Модерация заявок
│   ├── properties/ # Карточки объектов
│   └── sell/     # Форма подачи заявки
├── hooks/        # Кастомные хуки
├── pages/        # Страницы
├── store/        # Redux store + slices
└── types/        # TypeScript типы
```

## Роли

| Роль              | Доступ                              |
|-------------------|-------------------------------------|
| Анонимный         | Каталог, детали объекта, форма продажи |
| Модератор         | + Модерация заявок                  |
| Администратор     | + Управление модераторами           |

## Скрипты

```bash
npm run dev       # Запуск dev-сервера
npm run build     # Production-сборка
npm run preview   # Предпросмотр сборки
npm run lint      # Линтинг
```
