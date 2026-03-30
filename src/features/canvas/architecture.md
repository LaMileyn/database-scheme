# Canvas — архитектура

## Слои

Канвас состоит из трёх независимых слоёв, каждый отвечает за свою задачу:

```text
canvas-root (div, overflow:hidden)
├── GridLayer     — <canvas> с точечной сеткой
├── HtmlLayer     — <div> с CSS-трансформом, внутри — все узлы (TableNode и др.)
└── Тулбары       — абсолютно позиционированные, вне трансформа
    ├── CanvasToolbar        (низ-центр)
    └── CanvasActionsToolbar (справа)
```

**Почему два разных слоя для сетки и узлов?**

`<canvas>` быстрее для пиксельной отрисовки, но не умеет в React-компоненты. `HtmlLayer` — обычный div, умеет рендерить любые React-компоненты и HTML-элементы. Разделение позволяет каждому делать то, что он умеет лучше.

**Почему тулбары вне HtmlLayer?**

Если бы они были внутри `HtmlLayer`, они масштабировались и смещались бы вместе с холстом. Будучи снаружи, они всегда на фиксированной позиции в UI.

---

## Viewport (состояние канваса)

```ts
type TViewport = {
  scale: number;      // текущий масштаб, например 1.0 = 100%
  translateX: number; // сдвиг в пикселях по X
  translateY: number; // сдвиг в пикселях по Y
};
```

Хранится в Redux (`canvas-slice`). Все слои читают его и реагируют на изменения.

---

## Два пространства координат

В проекте есть два разных "мира" с координатами, и важно не путать их.

**Экранные координаты (screen space)** — пиксели относительно окна браузера.
`e.clientX / e.clientY` из mouse/pointer событий всегда в экранных координатах.
Они не зависят от зума и пана холста.

**Canvas-координаты (canvas space)** — пиксели в "мире" холста.
Именно их хранят `position.x / position.y` у TableNode.
При зуме и пане эти числа не меняются — меняется только то, где на экране они отображаются.

**Формула перевода canvas → screen:**

```text
screenX = canvasX * scale + translateX
```

**Зачем умножать на scale?**

Представь линейку. При scale=1 один сантиметр на холсте = один сантиметр на экране.
При scale=2 (зум 200%) линейка растянулась вдвое — каждый сантиметр на холсте теперь занимает два на экране. Элемент в точке 200px от начала холста окажется в 400px от начала HtmlLayer.

```text
scale=1:  |--100--|--100--|--100--|--200--|  → screenX=200
scale=2:  |----200----|----200----|----200----|----400----|  → screenX=400
scale=0.5:|50|50|50|100|  → screenX=100
```

То есть `canvasX * scale` — это расстояние от начала HtmlLayer до элемента с учётом текущего зума. А `+ translateX` — сдвиг самого HtmlLayer относительно экрана (пан).

**Пример:**

```text
Viewport: scale=2, translateX=100, translateY=50

TableNode сохранена в позиции canvas (200, 300).

На экране она появится в:
  screenX = canvasX * scale + translateX = 200 * 2 + 100 = 500px
  screenY = canvasY * scale + translateY = 300 * 2 + 50  = 650px
```

Теперь пользователь попанировал влево на 200px (translateX стало -100):

```text
  screenX = 200 * 2 + (-100) = 300px  ← таблица сдвинулась на экране
  canvasX = 200               ← в Redux ничего не изменилось
```

---

## HtmlLayer — один трансформ вместо O(n) обновлений

Можно было бы **не** использовать CSS-трансформ на контейнере, а вычислять экранную позицию каждого элемента напрямую:

```tsx
// Вариант БЕЗ HtmlLayer:
<TableNode style={{ left: canvasX * scale + translateX, top: canvasY * scale + translateY }} />
```

Это работает, но при каждом движении мыши React должен перерендерить **все** элементы,
чтобы обновить их `left/top`. При 50+ таблицах это заметно.

Текущий подход: один CSS-трансформ на HtmlLayer, а дети хранят фиксированные canvas-координаты:

```text
HtmlLayer (transform меняется при пане/зуме)
├── TableNode A  (left: 200, top: 300)  ← не трогаем
├── TableNode B  (left: 500, top: 100)  ← не трогаем
└── TableNode C  (left: 800, top: 400)  ← не трогаем
```

При пане — 1 CSS-изменение на HtmlLayer. Браузерный compositor двигает всё целиком,
JS и React даже не просыпаются. Это та же идея что `position: absolute` внутри `position: relative`.

```ts
// get-css-transform.ts
`translate(${translateX}px, ${translateY}px) scale(${scale})`
```

`transformOrigin: '0 0'` — трансформ считается от верхнего-левого угла, не от центра.
Это важно: если бы origin был в центре, математика зума была бы другой.

Элементы за пределами экрана просто не видны (`canvas-root` имеет `overflow: hidden`) —
canvas-пространство бесконечное, но пользователь видит только текущее "окно" в него.

---

## Pan (перемещение)

```ts
// apply-pan.ts
translateX += dx
translateY += dy
```

`dx/dy` — дельта в **экранных пикселях** (от pointermove). Применяется напрямую к translate без пересчёта по scale, потому что translate и scale в CSS-трансформе независимы.

---

## Zoom (масштабирование с фокусной точкой)

Суть: при зуме колёсиком пользователь ожидает, что точка под курсором остаётся на месте.

```ts
// apply-zoom.ts
const newScale = clamp(scale * (1 + delta))
const ratio   = newScale / scale

translateX = originX - ratio * (originX - translateX)
translateY = originY - ratio * (originY - translateY)
```

**Математика:** пусть `P` — точка под курсором в экранных координатах.
В canvas-пространстве она равна `(P - translate) / scale`.
После зума нам нужно, чтобы это значение не изменилось:

```text
(P - newTranslate) / newScale = (P - translate) / scale
newTranslate = P - newScale/scale * (P - translate)
             = P - ratio * (P - translate)
             = P(1 - ratio) + ratio * translate
```

Это и есть формула выше, где `P = origin`.

**`delta = -e.deltaY * 0.001`**
`deltaY` положительный при прокрутке вниз (= зум из), поэтому инвертируем знак.
`0.001` — коэффициент чувствительности: типичный `deltaY` = 100–150 пикселей,
умножаем → `delta ≈ 0.1–0.15`, то есть ±10–15% масштаба за один тик колёсика.

**Фиксированные ступени зума** (`ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5]`):
Тулбар не меняет scale плавно — он находит ближайший step и вызывает `applyZoom`
с `delta = targetScale / currentScale - 1`, что одноразово приводит к нужному значению.

---

## Dot Grid

```ts
// draw-dot-grid.ts
const step    = BASE_STEP * scale          // шаг сетки масштабируется
const offsetX = ((translateX % step) + step) % step  // сдвиг с wrap-around
```

**Зачем `(x % step + step) % step`?**
При отрицательном `translateX` обычный `%` в JS даёт отрицательный остаток.
Например: `-10 % 24 = -10`. Добавляем `step` и берём `%` снова → всегда положительный offset.
Это создаёт иллюзию бесконечной сетки: точки просто сдвигаются в пределах одного тайла.

`<canvas>` перерисовывается через `requestAnimationFrame`, а не через React state — это намного эффективнее для анимации.

---

## screenToCanvas

Обратная операция к `canvasX * scale + translateX` — переводит экранные координаты в canvas-пространство:

```ts
// screen-to-canvas.ts
x = (screenX - translateX) / scale
y = (screenY - translateY) / scale
```

Нужна когда пользователь что-то делает на экране (клик, добавление элемента) и нам надо знать где это находится в "мире" холста.

**Добавление таблицы в центр видимой области:**

```ts
// canvas-actions-toolbar.tsx
const screenX = rect.width / 2;   // центр экрана в пикселях браузера
const screenY = rect.height / 2;
const { x, y } = screenToCanvas(screenX, screenY, viewport);
addTable({ x: x - 90, y: y - 40 });
```

Если бы не делали преобразование и передали `x = screenX` напрямую — таблица встала бы в точку (screenX, ...) canvas-пространства. При scale=2 это оказалось бы далеко за пределами видимой области.

**Пример:**

```text
Viewport: scale=2, translateX=100. Центр экрана — screenX=600px.

canvasX = (600 - 100) / 2 = 250  ← именно здесь видит пользователь
```

Без преобразования: `x=600` → на экране это `600 * 2 + 100 = 1300px` — за правым краем.

**`- 90, - 40`** — таблица появляется отцентрованной по своему размеру (~180×80px),
а не от своего верхнего-левого угла.

---

## Структура файлов

```text
features/canvas/
├── core/
│   ├── model/
│   │   └── canvas-models.ts        # TViewport, TPoint, ZOOM_STEPS, константы
│   └── utils/
│       ├── viewport/
│       │   ├── clamp-scale.ts      # ограничить scale в MIN/MAX
│       │   ├── apply-pan.ts        # translate += delta
│       │   ├── apply-zoom.ts       # focal-point zoom
│       │   └── screen-to-canvas.ts # экранные → canvas координаты
│       ├── transform/
│       │   └── get-css-transform.ts # viewport → CSS строка
│       ├── grid/
│       │   └── draw-dot-grid.ts    # рисует точечную сетку на <canvas>
│       └── canvas-element/
│           ├── bring-to-front.ts   # maxZIndex + 1
│           ├── send-to-back.ts     # minZIndex - 1
│           └── move-element.ts     # обновить position элемента
├── hooks/
│   ├── use-canvas-pan.ts           # pointer events → pan dispatch
│   ├── use-canvas-zoom.ts          # wheel event → zoom dispatch
│   ├── use-canvas-grid.ts          # rAF loop + ResizeObserver для <canvas>
│   └── use-dragging-node.ts        # универсальный drag для узлов холста
├── store/
│   └── canvas-slice/               # RTK slice: pan, zoom, resetViewport
└── presentation/
    └── components/
        ├── canvas/
        │   ├── canvas.tsx          # корневой компонент, связывает всё
        │   ├── grid-layer.tsx      # <canvas> сетка
        │   └── html-layer.tsx      # трансформируемый div с узлами
        ├── canvas-toolbar/
        │   └── canvas-toolbar.tsx  # зум-остров (низ-центр)
        └── canvas-actions-toolbar/
            └── canvas-actions-toolbar.tsx  # действия (добавить таблицу и др.)
```
