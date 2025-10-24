# Инструкция по установке

## Замена Bun на npm

Проект был обновлен для использования npm вместо Bun. Для установки зависимостей выполните:

```bash
npm install
```

## Новые зависимости

Добавлены следующие зависимости:

### Redux
- `@reduxjs/toolkit` - современный Redux Toolkit
- `react-redux` - React интеграция для Redux

### GSAP
- `gsap` - библиотека для анимаций

### SASS
- `sass` - компилятор SASS
- `sass-loader` - загрузчик SASS для Webpack

## Запуск проекта

```bash
# Разработка
npm run dev

# Продакшн сборка
npm run prod

# Обычный запуск
npm start
```

## Изменения в коде

1. **Zustand → Redux**: Заменен Zustand на Redux Toolkit
2. **Анимации**: Добавлены GSAP анимации вместо самодельных
3. **SASS**: Настроена поддержка SASS в Webpack
4. **TypeScript**: Все типы обновлены для Redux

