# Entity Table — архитектура

## Модель данных

### TTableNode

```ts
interface TTableNode {
  id: string;
  name: string;
  comment: string | null;
  color: string | null;       // hex, для цвета шапки
  position: TPosition;        // { x, y } в canvas-пространстве
  zIndex: number;             // порядок наложения
  columns: TColumn[];
}
```

### TColumn + TColumnConfig (discriminated union)

Колонка имеет общие поля (nullable, isPrimaryKey и др.) и type-specific конфиг:

```ts
interface TColumn {
  id: string;
  name: string;
  nullable: boolean;
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  isUnique: boolean;
  defaultValue: string | null;
  comment: string | null;
  config: TColumnConfig;   // discriminated union по kind
}
```

`config` группирует типы по **kind** (семейству), а не по точному SQL-типу:

| kind       | SQL-типы                              | Доп. поля                         |
|------------|---------------------------------------|-----------------------------------|
| `integer`  | INTEGER, BIGINT, SMALLINT             | autoIncrement, unsigned           |
| `text`     | VARCHAR, TEXT, CHAR                   | length (null = неограниченный)    |
| `boolean`  | BOOLEAN                               | —                                 |
| `datetime` | DATE, TIMESTAMP, TIMESTAMPTZ, TIME    | precision, withTimezone           |
| `decimal`  | DECIMAL, FLOAT, DOUBLE                | precision, scale                  |
| `json`     | JSON, JSONB                           | —                                 |
| `uuid`     | UUID                                  | —                                 |
| `blob`     | BLOB                                  | —                                 |

**Зачем kind, а не просто type?**
В UI при смене типа внутри одного kind (например VARCHAR → TEXT) поля формы не меняются.
При смене kind (integer → text) — UI перестраивает релевантные поля.
Это не даёт UI сбрасывать `length` при каждом переключении между VARCHAR и CHAR.

---

## Перемещение таблиц

### Координаты

Таблица хранит `position: { x, y }` в **canvas-пространстве** (не в экранных пикселях).
`HtmlLayer` применяет CSS-трансформ ко всему контейнеру — поэтому `TableNode` просто делает:

```tsx
style={{ left: position.x, top: position.y }}
```

Никакого пересчёта при зуме/пане не нужно — трансформ сделает всё.

### useDraggingNode → useTableDrag

При перемещении мышь двигается в **экранных пикселях**, но хранить нужно в **canvas-пространстве**.

```
dx_canvas = dx_screen / scale
dy_canvas = dy_screen / scale
```

**Почему делим на scale?**
При scale = 2 (200%) один пиксель на экране = 0.5 пикселя в canvas.
Если бы не делили, таблица двигалась бы в 2 раза быстрее курсора.
При scale = 0.5 (50%) — в 2 раза медленнее.

```ts
// use-dragging-node.ts — универсальный хук для любых узлов
const dx = (e.clientX - lastPos.x) / scaleRef.current
const dy = (e.clientY - lastPos.y) / scaleRef.current
onDrag({ dx, dy })
```

```ts
// use-table-drag.ts — обёртка для таблиц
useDraggingNode({
  scale,
  onDragStart: () => bringTableToFront(id),  // поднять на верх
  onDrag: ({ dx, dy }) => moveTable({ id, dx, dy }),
})
```

**`e.stopPropagation()` в `onPointerDown`:**
Canvas тоже слушает `pointerdown` для pan. Если бы таблица не останавливала событие,
оба обработчика сработали бы одновременно и холст двигался бы вместо таблицы.

**`setPointerCapture`:**
Привязывает все последующие pointer-события к элементу, даже если курсор вышел за его границы.
Без этого при быстром движении мыши `pointermove` мог бы "потеряться" на другом элементе.

### moveTable в Redux

```ts
moveTable(state, { payload: { id, dx, dy } }) {
  const table = state.tables.find(t => t.id === id)
  // dx/dy уже в canvas-пространстве
  table.position.x += dx
  table.position.y += dy
}
```

---

## z-index управление

```ts
// bring-to-front.ts
maxZIndex += 1
element.zIndex = maxZIndex
```

Не компактифицируем (1,2,3,...) — просто инкрементируем глобальный максимум.
Это O(1) и не трогает остальные элементы.
При `bringTableToFront` вызывается автоматически при начале drag.

---

## Структура файлов

```
features/entity-table/
├── core/
│   ├── model/
│   │   ├── common.ts           # TPosition
│   │   ├── column-models.ts    # TColumn, TColumnConfig, TColumnKind
│   │   ├── table-models.ts     # TTableNode
│   │   └── relation-models.ts  # TRelation (для будущих связей)
│   └── utils/
│       └── create-table/
│           └── create-base-table-node.ts  # фабрика с дефолтной PK-колонкой
├── hooks/
│   └── use-table-drag.ts       # drag-обёртка для TTableNode
└── presentation/
    └── components/
        └── table-node/
            └── table-node.tsx  # визуальный узел таблицы на холсте
```
