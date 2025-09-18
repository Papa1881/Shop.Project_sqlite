# Shop.Project (SQLite, без Docker/MySQL)

Готовая реализация заданий:
- **25.6.1 Похожие товары**
- **25.6.2 Создание товара в админке**
- **25.6.3 SPA Shop.Client (React + TS + Router + Axios)**

## Стек
- Node 18+/22+, TypeScript
- Express, EJS
- **SQLite (better-sqlite3)** — база создаётся/засеивается автоматически при первом запуске
- React + Vite + TypeScript + React Router + Axios

## Запуск
```bash
cp .env.example .env
npm install
npm run build
npm start
# сервер напечатает http://localhost:3000