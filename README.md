# ERD Studio

Браузерный редактор схем баз данных — рисуешь таблицы, связи, экспортируешь SQL. Вдохновлён [ChartDB](https://chartdb.io). Всё хранится в **IndexedDB**, бекенда нет.

---

## Стек

| Категория      | Технология                    |
| -------------- | ----------------------------- |
| Фреймворк      | React 19 + TypeScript + Vite  |
| Стили          | Tailwind CSS v4               |
| Стейт          | Redux Toolkit                 |
| Хранилище      | Dexie.js (IndexedDB)          |
| Канвас         | @xyflow/react (React Flow)    |
| Роутинг        | React Router v7               |
| Локализация    | i18next                       |
| Тесты          | Vitest + Testing Library      |

---

## Страницы

| Роут             | Описание                          |
| ---------------- | --------------------------------- |
| `/`              | Главная — список диаграмм         |
| `/diagrams/:id`  | Редактор конкретной диаграммы     |

---

## Фичи

### P0 — Ядро

#### 1. Менеджер диаграмм (`/`)

- Создать новую диаграмму (имя + диалект БД)
- Переименовать / удалить диаграмму
- Список с датой последнего изменения

#### 2. Канвас редактора (`/diagrams/:id`)

- Таблицы как ноды на React Flow канвасе
- Drag & drop таблиц
- Zoom / pan
- Связи (edges) между таблицами по FK

#### 3. Редактор таблицы

- Создать таблицу (имя)
- Добавить / удалить / переименовать колонки
- Тип данных (с учётом диалекта)
- PK / NOT NULL / UNIQUE флаги
- Удалить таблицу

#### 4. Связи (Relationships)

- Добавить FK-связь между колонками двух таблиц
- Типы: one-to-one, one-to-many, many-to-many
- Удалить связь

#### 5. Хранение в IndexedDB (Dexie)

- Автосохранение при каждом изменении
- Схема: `diagrams`, `tables`, `columns`, `relationships`

---

### P1 — Важно, но не блокер

#### 6. Экспорт SQL DDL

- Генерация `CREATE TABLE` + `ALTER TABLE ADD CONSTRAINT`
- Диалекты: PostgreSQL, MySQL, SQLite, SQL Server

#### 7. Импорт из SQL

- Парсинг `CREATE TABLE` → автосоздание таблиц и связей
- Минимум: PostgreSQL и MySQL

#### 8. Выбор диалекта БД

- Задаётся при создании диаграммы
- Влияет на список типов данных и DDL-экспорт

#### 9. Экспорт в PNG/SVG

- Скриншот канваса

---

### P2 — Nice to have (потом)

- **10. AI-генерация схемы** — промпт → таблицы и связи (ключ вводит пользователь)
- **11. Шаблоны** — e-commerce, blog, auth, SaaS
- **12. Minimap и поиск по таблицам**
- **13. Undo/redo**

---

## Структура данных (IndexedDB)

```ts
// Diagram
{ id, name, dialect, createdAt, updatedAt }

// Table
{ id, diagramId, name, x, y, color }

// Column
{ id, tableId, name, type, isPrimaryKey, isNotNull, isUnique, defaultValue, order }

// Relationship
{ id, diagramId, sourceTableId, sourceColumnId, targetTableId, targetColumnId, type }
```

---

## Откладываем на потом

- Бекенд и БД на сервере
- Авторизация / аккаунты
- Real-time collaboration
- Синхронизация с живой БД
