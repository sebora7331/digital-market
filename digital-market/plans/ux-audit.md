# UX/UI и Frontend-аудит лендинга «Digital Market»

Объект: Flask-лендинг цифрового маркетплейса.
Файлы: [`templates/index.html`](../templates/index.html), [`css/style.css`](../css/style.css), [`python/app.py`](../python/app.py).
Принцип: точечные правки, без полного переписывания сайта.

## Общая оценка
Проект выглядит современно (тёмная тема, градиенты, glassmorphism), структура логична, есть адаптив и базовое меню. Главные проблемы — **мелкая типографика**, **доступность (фокус, ссылки-обманки)** и **недостаточное SEO**. Ниже — приоритетный список улучшений с конкретными исправлениями.

---

## 🔴 Приоритет HIGH (критично)

### H1. Мелкие размеры шрифта
Где: [`css/style.css:8`](../css/style.css:8) (body без размера), вторичный текст 9–14px — [`css/style.css:26`](../css/style.css:26), [`css/style.css:30`](../css/style.css:30), [`css/style.css:37`](../css/style.css:37), [`css/style.css:46`](../css/style.css:46), [`css/style.css:61`](../css/style.css:61), [`css/style.css:83`](../css/style.css:83), [`css/style.css:97`](../css/style.css:97), [`css/style.css:100`](../css/style.css:100).
Проблема: основной и вторичный текст 9–14px ниже комфортного минимума, читаемость страдает.
Исправление: `body { font-size: 16px; }`; вторичный текст (`--muted`) — 15–16px; мелкие метки/бейджи — минимум 11–12px. Поднять line-height вторичного текста до 1.6–1.7.

### H2. Нет видимых состояний фокуса
Где: [`css/style.css:9`](../css/style.css:9) (нет `:focus-visible`).
Проблема: при навигации с клавиатуры не видно, где находится пользователь.
Исправление: добавить
`a:focus-visible, button:focus-visible { outline: 2px solid var(--purple-light); outline-offset: 3px; border-radius: 6px; }`

### H3. Ссылки-обманки
Где: [`templates/index.html:25`](../templates/index.html:25) («Войти» → `#contacts`), [`templates/index.html:106`](../templates/index.html:106)–[`108`](../templates/index.html:108) («Подробнее» → `#contacts`), [`templates/index.html:123`](../templates/index.html:123) («Поддержка», «Условия использования» → `#contacts`).
Проблема: пользователь ожидает вход/документ, а попадает в футер. Подрывает доверие.
Исправление: либо страницы-заглушки (вход, условия), либо честные якоря, либо пометка «скоро» и `aria-disabled`.

### H4. Неполное SEO-оформление
Где: [`templates/index.html:3`](../templates/index.html:3)–[`11`](../templates/index.html:11).
Проблема: есть только title/description. Нет Open Graph/Twitter-карточек, canonical, favicon и структурированных данных.
Исправление: добавить `og:title`, `og:description`, `og:image`, `og:type`, `twitter:card`, `<link rel="canonical">`, favicon и JSON-LD (`Organization`/`WebSite`).

### H5. Изображения без размеров и приоритета загрузки
Где: [`templates/index.html:46`](../templates/index.html:46) (hero), [`templates/index.html:64`](../templates/index.html:64) (about).
Проблема: нет width/height → сдвиг вёрстки (CLS); hero грузится без приоритета.
Исправление: задать явные `width`/`height`, для hero — `fetchpriority="high"`, для остальных — `loading="lazy" decoding="async"`.

---

## 🟡 Приоритет MEDIUM (важно)

### M1. Непоследовательная система иконок
Где: эмодзи 🎮💻🛒 — [`templates/index.html:78`](../templates/index.html:78)–[`81`](../templates/index.html:81), [`26`](../templates/index.html:26); текстовые глифы ↯◇✓☏✦◈ — [`90`](../templates/index.html:90)–[`93`](../templates/index.html:93).
Проблема: эмодзи по-разному рисуются на ОС и выглядят непрофессионально, смешение стилей.
Исправление: заменить на единый инлайн-SVG-набор (например Lucide), один stroke и размер.

### M2. Навигация без активного состояния
Где: [`templates/index.html:20`](../templates/index.html:20)–[`23`](../templates/index.html:23), [`css/style.css:16`](../css/style.css:16).
Проблема: непонятно, в каком разделе находится пользователь.
Исправление: scroll-spy через `IntersectionObserver`, подсветка текущего пункта классом `.active`.

### M3. Мобильное меню: нет анимации и закрытия вне
Где: [`templates/index.html:128`](../templates/index.html:128)–[`141`](../templates/index.html:141).
Проблема: меню появляется резко, не закрывается по клику вне, нет `aria-controls`, фокус не удерживается.
Исправление: transition, закрытие по клику вне/`Escape`, `aria-controls="navigation"`, блокировка скролла body, перенос фокуса.

### M4. Дублирование секций «Каталог» и «Популярные товары»
Где: [`templates/index.html:71`](../templates/index.html:71)–[`112`](../templates/index.html:112).
Проблема: две секции ведут к товарам, размывают путь к цели.
Исправление: чётко развести — «Категории» (навигация по типу) и «Подборка товаров», либо объединить.

### M5. Конкуренция CTA
Где: [`templates/index.html:40`](../templates/index.html:40) (primary), [`106`](../templates/index.html:106)–[`108`](../templates/index.html:108), [`115`](../templates/index.html:115) (primary).
Проблема: несколько равнозначных primary-кнопок на экран ослабляют главное действие.
Исправление: один primary на видимую область, остальные — `ghost`/текстовые ссылки.

### M6. Корзина без индикатора
Где: [`templates/index.html:26`](../templates/index.html:26).
Проблема: 🛒 без счётчика — непонятно, есть ли товары.
Исправление: добавить badge с количеством (скрывать при нуле), заменить эмодзи на SVG.

---

## 🟢 Приоритет LOW (полировка)

### L1. Skip-link и семантика
Где: [`templates/index.html:31`](../templates/index.html:31) (`<main>` без id).
Исправление: `id="main"` и скрытый `skip-link` «Перейти к содержимому» для клавиатурных пользователей.

### L2. hero-изображение и blend-режим
Где: [`css/style.css:40`](../css/style.css:40) (`mix-blend-mode: screen` + mask).
Проблема: на светлом фоне/при ошибке загрузки возможны артефакты и «пропажа» картинки.
Исправление: проверить, при необходимости заменить blend на градиент-оверлей.

### L3. SEO-заголовок и тексты
Где: [`templates/index.html:37`](../templates/index.html:37) (h1), [`59`](../templates/index.html:59)–[`60`](../templates/index.html:60).
Исправление: усилить h1 ключевыми словами («игровые ключи, подписки, ПО»), добавить конкретику/цифры и социальные доказательства (отзывы, гарантии).

### L4. Анимации появления
Где: [`css/style.css:149`](../css/style.css:149) (уже учтён `prefers-reduced-motion`).
Исправление: добавить мягкое появление секций по скроллу, уважая reduced-motion.

---

## Что уже хорошо
- Единая цветовая схема (тёмный фон + акцент-пурпур), аккуратные градиенты и тени.
- Адаптив: брейкпоинты 950/700/390px, сетки корректно перестраиваются.
- Один `h1`, семантические `header/main/section/footer`, `lang="ru"`.
- Учтён `prefers-reduced-motion`, есть preconnect для шрифтов.

## Рекомендуемый порядок внедрения
1. HIGH: H1 → H2 → H3 → H4 → H5.
2. MEDIUM: M1 → M2 → M3 → M5 → M4 → M6.
3. LOW: L1 → L2 → L3 → L4.
