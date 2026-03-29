# Architecture

## Принципы

### 1. Feature-based structure
Код делится на **features** (бизнес-домены), **pages** (роуты), и **shared** (общее).

Правило импортов:
- `pages` импортируют из `features` и `shared`
- `features` импортируют только из `shared` (не из других features и не из pages)
- `shared` не импортирует ни из `features`, ни из `pages`

### 2. Dexie — source of truth, RTK — только UI state

| Что | Где живёт |
| --- | --- |
| Диаграммы, таблицы, колонки, связи | Dexie (IndexedDB) |
| Viewport канваса (pan, zoom) | RTK slice |
| Выбранная таблица / активный элемент | RTK slice |
| Открытые диалоги, sidebar width | RTK slice |

Реактивное чтение из Dexie — через `useLiveQuery`. Нет дублирования данных в Redux.

### 3. Feature public API
Каждая фича экспортирует только через `index.ts`. Импорты из внутренностей фичи (`features/tables/api/...`) запрещены снаружи.

### 4. Sidebar — не фича, а page-level компонент
Sidebar не содержит бизнес-логики — он компонует данные из фичей (`tables`, `columns`).
Живёт в `pages/editor/components/sidebar/`.
Фичи не знают о сайдбаре; сайдбар знает о фичах.

### 5. `core/` — домен без UI

Внутри каждой фичи есть папка `core/` — всё что не знает о React:

- `core/model/` — TypeScript типы и интерфейсы
- `core/use-cases/` — бизнес-логика (чистые функции, не хуки)
- `core/utils/` — чистые утилиты

`hooks/` живёт на уровне выше `core/` — это адаптеры: берут `core/` + `api/` и оборачивают в React (`useLiveQuery`, `useDispatch`, `useCallback`).

### 6. Соглашение по именованию

| Паттерн | Где | Назначение |
| --- | --- | --- |
| `use-{entity}.ts` | `hooks/` | Читает данные из Dexie через `useLiveQuery` |
| `use-{action}.ts` | `hooks/` | UI-хук: вызывает use-case + dispatch, имеет React-зависимости |
| `use-{ui-state}.ts` | `hooks/` | Читает/пишет RTK state |
| `{action}.ts` | `core/use-cases/` | Чистая функция бизнес-логики (не хук) |

---

## Файловая структура

```
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx               # Определение роутов
│   └── store.ts                 # RTK store (только UI slices)
│
├── db/
│   ├── db.ts                    # Dexie instance и класс БД
│   └── types.ts                 # TypeScript типы, совпадающие со схемой Dexie
│
├── features/
│   │
│   ├── diagrams/                # Управление диаграммами
│   │   ├── core/                # Домен: без React, без UI
│   │   │   ├── model/
│   │   │   │   └── diagram.types.ts     # Тип Diagram
│   │   │   ├── use-cases/
│   │   │   │   ├── create-diagram.ts    # Чистая функция бизнес-логики
│   │   │   │   ├── rename-diagram.ts
│   │   │   │   └── delete-diagram.ts
│   │   │   └── utils/
│   │   │       └── diagram.utils.ts     # getDefaultDialect, ...
│   │   ├── api/
│   │   │   └── diagrams.api.ts          # Dexie CRUD (нет React-зависимостей)
│   │   ├── hooks/                       # React-адаптеры: useLiveQuery, dispatch
│   │   │   ├── use-diagrams.ts          # Список всех диаграмм
│   │   │   ├── use-diagram.ts           # Одна диаграмма по id
│   │   │   ├── use-create-diagram.ts    # Вызывает core/use-cases + api
│   │   │   ├── use-rename-diagram.ts
│   │   │   └── use-delete-diagram.ts
│   │   └── index.ts
│   │
│   ├── tables/                  # Управление таблицами
│   │   ├── core/
│   │   │   ├── model/
│   │   │   │   └── table.types.ts       # Тип Table (id, diagramId, name, x, y, color)
│   │   │   ├── use-cases/
│   │   │   │   ├── create-table.ts
│   │   │   │   ├── move-table.ts
│   │   │   │   ├── rename-table.ts
│   │   │   │   └── delete-table.ts
│   │   │   └── utils/
│   │   │       └── table.utils.ts       # generateTableColor, getInitialPosition, ...
│   │   ├── api/
│   │   │   └── tables.api.ts
│   │   ├── hooks/
│   │   │   ├── use-tables.ts            # Все таблицы диаграммы
│   │   │   ├── use-table.ts             # Одна таблица по id
│   │   │   ├── use-create-table.ts
│   │   │   ├── use-move-table.ts
│   │   │   ├── use-rename-table.ts
│   │   │   └── use-delete-table.ts
│   │   └── index.ts
│   │
│   ├── columns/                 # Колонки таблиц
│   │   ├── core/
│   │   │   ├── model/
│   │   │   │   └── column.types.ts      # Тип Column + ColumnType enum
│   │   │   ├── use-cases/
│   │   │   │   ├── add-column.ts
│   │   │   │   ├── update-column.ts
│   │   │   │   └── delete-column.ts
│   │   │   └── utils/
│   │   │       └── column.utils.ts      # getDefaultType(dialect), columnTypeOptions, ...
│   │   ├── api/
│   │   │   └── columns.api.ts
│   │   ├── hooks/
│   │   │   ├── use-columns.ts
│   │   │   ├── use-add-column.ts
│   │   │   ├── use-update-column.ts
│   │   │   └── use-delete-column.ts
│   │   └── index.ts
│   │
│   ├── relationships/           # FK-связи между таблицами
│   │   ├── core/
│   │   │   ├── model/
│   │   │   │   └── relationship.types.ts
│   │   │   └── use-cases/
│   │   │       ├── create-relationship.ts
│   │   │       └── delete-relationship.ts
│   │   ├── api/
│   │   │   └── relationships.api.ts
│   │   ├── hooks/
│   │   │   ├── use-relationships.ts
│   │   │   ├── use-create-relationship.ts
│   │   │   └── use-delete-relationship.ts
│   │   └── index.ts
│   │
│   ├── canvas/                  # UI state канваса (вьюпорт, выделение)
│   │   ├── core/
│   │   │   └── model/
│   │   │       └── canvas.slice.ts      # RTK slice: viewport, selectedTableId
│   │   ├── hooks/
│   │   │   ├── use-canvas.ts
│   │   │   └── use-selected-table.ts
│   │   └── index.ts
│   │
│   ├── export/                  # Генерация DDL SQL
│   │   ├── core/
│   │   │   ├── model/
│   │   │   │   └── export.types.ts
│   │   │   └── utils/
│   │   │       ├── export.utils.ts      # Точка входа (выбирает диалект)
│   │   │       └── dialects/
│   │   │           ├── postgres.ts
│   │   │           ├── mysql.ts
│   │   │           ├── sqlite.ts
│   │   │           └── mssql.ts
│   │   ├── hooks/
│   │   │   └── use-export-sql.ts
│   │   └── index.ts
│   │
│   └── import/                  # Парсинг SQL → схема
│       ├── core/
│       │   └── utils/
│       │       └── sql-parser.utils.ts
│       ├── hooks/
│       │   └── use-import-sql.ts
│       └── index.ts
│
├── pages/
│   ├── home/                    # Страница со списком диаграмм
│   │   ├── HomePage.tsx
│   │   └── components/
│   │       ├── DiagramCard.tsx
│   │       └── CreateDiagramDialog.tsx
│   │
│   └── editor/                  # Редактор диаграммы
│       ├── EditorPage.tsx
│       └── components/
│           ├── canvas/          # React Flow обёртка
│           │   ├── DiagramCanvas.tsx
│           │   ├── nodes/
│           │   │   └── TableNode.tsx
│           │   └── edges/
│           │       └── RelationshipEdge.tsx
│           └── toolbar/         # Zoom controls, диалект, экспорт
│               └── Toolbar.tsx
│
├── shared/
│   ├── layout/
│   │   └── EditorLayout.tsx     # Header + Sidebar + canvas slot
│   ├── components/
│   │   ├── Header/              # Верхнее меню (название диаграммы, действия)
│   │   │   └── Header.tsx
│   │   ├── Sidebar/             # Левая панель (таблицы, навигация)
│   │   │   ├── Sidebar.tsx
│   │   │   ├── TableList/
│   │   │   │   ├── TableList.tsx
│   │   │   │   └── TableListItem.tsx
│   │   │   └── TableEditor/
│   │   │       ├── TableEditor.tsx
│   │   │       ├── ColumnRow.tsx
│   │   │       └── AddColumnButton.tsx
│   │   └── ui/                  # Примитивы (Button, Input, Modal, ...)
│   ├── hooks/                   # Утилитарные хуки (useDebounce, useLocalStorage)
│   ├── utils/                   # Чистые утилиты (cn, formatDate, generateId)
│   └── types/                   # Общие TypeScript типы (Dialect, DBDialect enum)
│
└── i18n/
    ├── index.ts
    └── locales/
        ├── en.json
        └── ru.json
```

---

## Как устроена фича (пример: `tables`)

```
features/tables/
├── core/                        # Домен — не знает про React
│   ├── model/
│   │   └── table.types.ts       # interface Table { id, diagramId, name, x, y, color }
│   ├── use-cases/
│   │   └── create-table.ts      # (data) => Table  — чистая функция, никакого useCallback
│   └── utils/
│       └── table.utils.ts       # generateTableColor(), getInitialPosition()
├── api/
│   └── tables.api.ts            # db.tables.add/update/delete  — Dexie, не React
├── hooks/                       # React-адаптеры (знают про useLiveQuery, dispatch)
│   ├── use-tables.ts            # useLiveQuery(() => db.tables.where({ diagramId }).toArray())
│   └── use-create-table.ts      # useCallback → вызывает core/use-cases + api
└── index.ts                     # export { useTables, useCreateTable, type Table }
```

Поток данных:

```txt
hook (use-create-table)
  → core/use-case (create-table)   ← строит объект, валидирует
  → api (tables.api)               ← пишет в Dexie
  → useLiveQuery реагирует          → UI обновляется
```

---

## Диалекты БД

Поддерживаемые диалекты определены в `shared/types/dialect.types.ts`:

```ts
export type DBDialect = 'postgresql' | 'mysql' | 'sqlite' | 'mssql';
```

Каждая фича (`columns`, `export`, `import`) учитывает диалект через этот тип.
