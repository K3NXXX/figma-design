# GameOS — правила для Claude

## Стек
- React + TypeScript + Vite
- React Router v7 (`BrowserRouter`, `NavLink` з `end` prop)
- CSS Modules (plain `.css` файли, без Tailwind, без styled-components)
- Figma file key: `hQb1xFxYT5MsQHseceSUao`

## Дизайн-токени (`src/styles/tokens.css`)
```
--color-background: #101014
--color-surface:    #1f1f23
--color-primary:    #2563eb
--color-text:       #f5f5f7
--radius-s: 8px  --radius-m: 10px  --radius-l: 12px  --radius-xl: 14px
--page-width: 1440px  --content-width: 1310px
```
Завжди використовуй ці токени — ніяких hardcoded кольорів крім виняткових (progress green `#3dd68c`, priority colors).

## CSS-конвенції
- Fluid flex замість fixed px: `flex: 2 1 0`, `flex: 3 1 0`, `flex: 1 1 0` + `min-width: 0`
- Fluid card cover: `aspect-ratio: 283 / 180` замість `height: 180px`
- Кнопки без рамки: `border: none; background: transparent; cursor: pointer`
- Select з chevron: `appearance: none; background-image: url("data:image/svg+xml,...")`
- Tabs: `border-radius: 20px; height: 40px; padding: 0 20px`
- Active tab: `background: var(--color-primary)`

## Брейкпоінти
| Viewport | Поведінка |
|---|---|
| ≤1024px | Library grid: 2 колонки; Header: аватар 48px |
| ≤768px | Header: тільки іконки (ховаємо nav + search); Controls: column layout |
| ≤600px | Library grid: 1 колонка; Backlog wishlist: горизонтальні картки |

## Header (`src/components/Header.css`)
- До 768px: повний header (logo + search + Wishlist + Cart + avatar)
- ≤768px: burger + logo + search-icon + avatar (40px)
- NAV (`Wishlist`, `Cart`) прихований тільки на ≤768px, НЕ на ≤1024px

## Routing (`src/App.tsx`)
```
/          → DashboardPage
/library   → LibraryPage
/backlog   → BacklogPage
```
Sidebar посилання через `NavLink` з `end` prop для `/`.

## Дані (`src/data.ts`)
- Всі дані та типи — в `src/data.ts`
- Імпорти зображень на початку файлу: `import wukongCard from './assets/wukong-card.png'`
- Не додавай `wukong.png` там де треба `wukong-card.png` (card cover)

## Backlog page-специфічно
- Priority badge кольори:
  - High: `rgba(239,68,68,0.15)` bg / `#ef4444` text
  - Medium: `rgba(249,115,22,0.15)` bg / `#f97316` text
  - Low: `rgba(34,197,94,0.15)` bg / `#22c55e` text
- На ≤1024px: ховаємо час (`backlog-row__time`)
- На ≤768px: ховаємо номер, badge, sort dropdown
- Rows: `height: 80px; align-items: center`

## Figma workflow
- Завжди `get_screenshot` перед `get_design_context`
- Figma account: loomio.cloud@gmail.com (K3nX — rate limited)
- Frame IDs для backlog: desktop `2026:2`, tablet `2072:2`, mobile `2073:2`
- Не використовуй тимчасові Figma asset URLs в коді — скачуй `curl -L`

## Загальні правила
- Pixel-perfect з Figma: виміряй відстані, не гадай
- Не додавай фічі яких немає в дизайні
- Не коментуй код без потреби
- TypeScript strict — `npx tsc --noEmit` має бути чистим
