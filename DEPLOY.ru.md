# Выкладка Horizon 2051 как статичного сайта

[English](DEPLOY.md) · **Русский**

Папка `dist/` самодостаточна: нет внешних запросов при загрузке, нет сервера и базы. Подойдёт любой статичный хостинг с CDN.

## 1. Собрать с настоящим адресом
Мета-теги для соцсетей требуют абсолютных ссылок. Укажите адрес, где страница будет лежать (с `/` на конце):

```bash
python3 build_dist.py --url https://ваш-домен.example/horizon-2051/
```

Скрипт копирует `style.css`, `data.js`, `core.js`, `views.js`, `app.js`, делает `dist/index.html` без Google Fonts и с тегами OpenGraph и Twitter. Шрифты (`dist/fonts`, `dist/fonts.css`) и `dist/og.png` уже лежат в `dist/` и скриптом не трогаются.

## 2. Загрузить `dist/`
- **Cloudflare Pages:** создать проект и загрузить папку `dist` (файл `_headers` с кэшем подхватится).
- **GitHub Pages:** готовый workflow `.github/workflows/pages.yml` собирает `dist/` и выкладывает при каждом пуше в `main`. Нужно сделать репозиторий публичным (на бесплатном тарифе организации Pages для приватных недоступны) и выбрать `Settings → Pages → Source: GitHub Actions`. Адрес берётся автоматически, `--url` указывать не нужно.
- **Netlify:** перетащить папку `dist` на netlify.com/drop или `netlify deploy --dir dist --prod`.
- **Свой сервер:** любой nginx или Caddy, достаточно раздавать файлы; включите gzip или brotli.

Вес: около 400 КБ страницы, скриптов и стилей (около 115 КБ в сжатом виде), около 95 КБ шрифтов, картинка для соцсетей около 85 КБ.

## 3. Проверить превью ссылки
Отладчики превью кэшируют результат, поэтому проверяйте после выкладки:
- Facebook: developers.facebook.com/tools/debug
- X (Twitter), Reddit, Telegram: просто вставьте ссылку и посмотрите карточку.

## Что менять после правок
Любую правку делайте в корне (`index.html`, `data.js`, ...), затем снова запускайте `build_dist.py` с тем же адресом. Картинку `dist/og.png` рисует `og/og.html` (1200×630, Chrome headless):

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot=dist/og.png file://$PWD/og/og.html
```

Диаграмма в картинке (`og/chart.svg`) нарисована по данным `data.js` на момент создания и сама не обновляется.

## Лицензии
Шрифты Onest и IBM Plex Mono распространяются по SIL Open Font License; файлы взяты с Google Fonts.
