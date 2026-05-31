# Modern Tile Works — Website

Багатосторінковий сайт для Modern Tile Works, LLC (Blaine, MN) у стилі наданих референсів — мінімалізм, світлий фон, темні акцентні блоки, велика типографіка, фокус на зображеннях.

## Структура

```
modern-tile-works/
├── index.html                   # Головна сторінка
├── services.html                # Огляд усіх послуг
├── tile-installation.html       # Послуга: Tile Installation
├── bathroom-remodeling.html     # Послуга: Bathroom Remodeling
├── kitchen-remodeling.html      # Послуга: Kitchen Remodeling
├── flooring-installation.html   # Послуга: Flooring Installation
├── countertops.html             # Послуга: Countertops & Backsplashes
├── contact.html                 # Контактна форма
├── css/
│   └── styles.css               # Усі стилі
├── js/
│   └── script.js                # Анімації, FAQ, мобільне меню
└── fonts/
    └── InterTight-*.ttf         # Шрифти Inter Tight (всі weights)
```

## Як запустити локально

```bash
# З папки modern-tile-works/
python3 -m http.server 8000
# Відкрити http://localhost:8000
```

Або просто відкрити `index.html` у браузері (деякі функції, як-от шрифти, можуть не працювати через `file://` протокол — тому краще через локальний сервер).

## Дизайн

**Палітра**
- Фон: `#f6f5f2` (крем)
- Поверхні: `#ffffff`
- Основний текст: `#1a1a1a` (темний)
- Акцент: `#c9742c` (теракотовий — для italic-акцентів)

**Типографіка**
- Шрифт: Inter Tight (підключено локально, всі weights від Light до Bold)
- Великі italic-акценти для головних слів (як у референсах Asterix / Miracle)

**Компоненти**
- Темна pill-навігація
- Закруглені кнопки з стрілками-іконками
- Marquee-стрічка з назвами послуг
- Картки послуг з hover-ефектами
- Темна process-секція з radial glow
- Gallery з captions на hover
- Embedded Google Map на локації
- FAQ-акордеон
- Форма контакту з feedback-станом

## Анімації та взаємодія

- **Scroll reveal** — елементи плавно з'являються при скролі (IntersectionObserver)
- **Stagger** — послідовна поява дочірніх елементів
- **Parallax** — плавне зміщення hero/about зображень (через `data-parallax`)
- **Hover** — scale на зображеннях, translate на стрілках, lift карток
- **Hero title** — легкий cursor-follow рух
- **Marquee** — безкінечна горизонтальна прокрутка
- **Header** — ледь помітна тінь при скролі
- **Mobile menu** — повноекранне overlay меню

Всі анімації поважають `prefers-reduced-motion` — для користувачів з увімкненою налаштовуванням зменшеної анімації контент показується одразу.

## Зображення

Всі фото підтягуються з Unsplash (безкоштовно, commercial use). При розгортанні на хостингу все завантажиться автоматично. Для локального тестування потрібен інтернет.

Якщо хочете замінити на власні фото:
1. Покладіть файли у папку (напр. `images/`)
2. Замініть `https://images.unsplash.com/...` на `images/your-photo.jpg`

## Адаптив

- **> 1024px** — десктопна повна сітка
- **768–1024px** — планшетна сітка (2 колонки)
- **< 768px** — мобільна (1 колонка, бургер-меню)

## Пам'ятайте

- Форма контакту зараз має лише візуальну валідацію. Для реального надсилання потрібен бекенд (напр. Formspree, Netlify Forms, або власний endpoint). У `script.js` це файл-місце де форма обробляється — замініть `setTimeout` на реальний `fetch`.
- Telephone `(763) 555-1234` та email `hello@moderntileworks.com` — замініть на реальні у всіх файлах (простий глобальний search & replace).
- Google Maps iframe зараз показує загальний вид Blaine, MN — для показу точної адреси згенеруйте новий embed через Google Maps → Share → Embed.

## SEO

- Кожна сторінка має унікальний `<title>` та `<meta description>`
- Семантичні HTML-теги (`<header>`, `<nav>`, `<section>`, `<footer>`, `<h1>` на кожній сторінці)
- Breadcrumbs на підсторінках
- Alt-тексти на зображеннях
