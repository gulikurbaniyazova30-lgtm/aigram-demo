# AI Gram — frontend

Главная страница AI Gram, собранная по дизайн-хендоффу
`../design_handoff_aigram_homepage` (артборды Desktop 1440 и Mobile 390).

Стек: **Vite 6 + React 19 + TypeScript**, **CSS Modules** поверх слоя токенов,
`react-router-dom` для локалей, `motion` для анимаций.

## Запуск

```bash
npm install
npm run dev        # http://localhost:5173 → редирект на /uz
npm run build      # tsc -b + vite build
npm run preview    # предпросмотр прод-сборки
npm run typecheck
```

## Структура

```
src/
  styles/tokens.css      все токены хендоффа (цвета-состояния, шрифты, радиусы,
                         тени, геометрия сигнальной рельсы)
  styles/global.css      reset, базовая типографика, утилиты only-desktop/only-mobile,
                         prefers-reduced-motion
  i18n/                  uz.ts — источник истины и тип словаря; ru.ts обязан
                         повторять его структуру (иначе ошибка типов)
  components/ui/         Button, Chip, Mono/SampleBadge, SectionHeading, RichText
  components/layout/     Header, Footer, LocaleSwitcher, Section, SignalRail
  components/motion/     Reveal, TypeOnce, useScrollProgress, useMediaQuery,
                         usePrefersReducedMotion
  components/sections/   12 блоков страницы в порядке макета
  pages/home/HomePage    сборка страницы (подключается через React.lazy)
```

Кабинет и другие разделы лягут рядом с `pages/home` — токены, локали и
UI-примитивы уже общие, лендинг вынесен в отдельный чанк.

## Как устроен адаптив

Референс задаёт две фиксированные ширины, реализованы три состояния:

| Ширина | Поведение |
|---|---|
| ≥1200px | десктопный артборд 1:1, контент центрируется в `max-width: 1440px` |
| 768–1199px | та же структура с ужатой рельсой и паддингами (`--rail-x`, `--content-left`), широкие сцены скроллятся внутри контейнера |
| <768px | мобильный артборд 390: другие отступы, состав и сокращённые подписи |

Различия копирайтинга между артбордами живут в словаре (`*Mobile`-ключи) и
переключаются классами `only-desktop` / `only-mobile` /
`block-only-desktop` / `block-only-mobile` из `global.css`.
JS-детект ширины (`useMediaQuery`) используется только там, где отличается сама
структура сцены — sticky-сцена «путь сообщения» и состав диалога.

## Сигнальная нить и motion

- `SignalRail` в каждой секции: приглушённая база + «сигнал», который
  прочерчивается по мере скролла секции (`useScrollProgress`, обычный
  scroll-listener — без rAF-опроса, поэтому предсказуем и проверяем).
- Секция «Qanday ishlaydi» на десктопе — pinned-контейнер высотой `520vh`
  с 8 состояниями; на мобайле и при `prefers-reduced-motion` те же 8 этапов
  выводятся обычным списком.
- Hero: сообщение печатается посимвольно, затем чипы распознавания
  появляются со stagger 120 мс.
- `prefers-reduced-motion: reduce` выключает всё движение и показывает
  конечные состояния.

### Дев-флаг `?nomotion`

`http://localhost:5173/uz?nomotion` — принудительно статичный режим (то же, что
системное `prefers-reduced-motion`). Нужен для сверки с макетом и скриншотов.

### Стенд для сверки

`http://localhost:5173/dev/preview.html` — два iframe фиксированной ширины
(1440 и 390) рядом, как артборды 2a/2b в хендоффе. В прод-сборку не попадает.

## Контент

- UZ-тексты взяты из референса дословно (апострофы: `ʻ` U+02BB в oʻ/gʻ,
  `ʼ` U+02BC в taʼlim/masʼul/AIʼni).
- `ru.ts` — **черновой перевод, ждёт утверждения заказчиком** (по хендоффу
  RU-копирайтинг предоставляет заказчик).
- Правила хендоффа соблюдаются: без цен, тарифов, слова «бесплатно» и
  выдуманных метрик. Условные данные помечены `SAMPLE DATA — REPLACE BEFORE
  DELIVERY` и `[TASDIQLANG — PLACEHOLDER]` — снимать пометки только вместе с
  заменой на реальные данные.
- Колонка MVP в секции «MVP va rivojlanish» финальна; «SINOVDA» и «REJADA»
  заполняет заказчик.

## Ассеты

`public/aigram-logo.svg` (тёмный wordmark) и `public/aigram-logo-light.svg`
(ivory-wordmark для тёмных фонов) — копии из хендоффа, пропорции 167×48 не
менять. Шрифты Space Grotesk / IBM Plex Sans / IBM Plex Mono self-hosted через
`@fontsource`.
