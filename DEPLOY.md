# Hosting Horizon 2051 as a static site

[English](DEPLOY.md) · [Русский](DEPLOY.ru.md)

The `dist/` folder is self-contained: no external requests on load, no server, no database. Any static host with a CDN will do.

## 1. Build with the real address
The social-preview meta tags need absolute links. Pass the address where the page will live (with a trailing `/`):

```bash
python3 build_dist.py --url https://your-domain.example/horizon-2051/
```

The script copies `style.css`, `data.js`, `core.js`, `views.js` and `app.js`, and writes `dist/index.html` without Google Fonts and with OpenGraph and Twitter tags. The fonts (`dist/fonts`, `dist/fonts.css`) and `dist/og.png` already sit in `dist/` and are left untouched by the script.

## 2. Upload `dist/`
- **Cloudflare Pages:** create a project and upload the `dist` folder (the `_headers` file with cache rules is picked up).
- **GitHub Pages:** the ready-made workflow `.github/workflows/pages.yml` builds `dist/` and deploys it on every push to `main`. The repository must be public (Pages is not available for private repositories on a free organization plan), and `Settings → Pages → Source` must be set to **GitHub Actions**. The address is taken automatically, so `--url` is not needed.
- **Netlify:** drag the `dist` folder onto netlify.com/drop, or run `netlify deploy --dir dist --prod`.
- **Your own server:** any nginx or Caddy will do, just serve the files; turn on gzip or brotli.

Size: about 400 KB of page, scripts and styles (about 115 KB compressed), about 95 KB of fonts, and a social-preview image of about 85 KB.

## 3. Check the link preview
Preview debuggers cache their results, so check after deploying:
- Facebook: developers.facebook.com/tools/debug
- X (Twitter), Reddit, Telegram: just paste the link and look at the card.

## What to do after changes
Make every change in the repository root (`index.html`, `data.js`, ...), then run `build_dist.py` again with the same address. The image `dist/og.png` is drawn from `og/og.html` (1200×630, headless Chrome):

```bash
google-chrome --headless=new --no-sandbox --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot=dist/og.png file://$PWD/og/og.html
```

The chart inside the image (`og/chart.svg`) was drawn from the `data.js` data at the time it was made and does not update by itself.

## Licenses
The fonts Onest and IBM Plex Mono are distributed under the SIL Open Font License; the files come from Google Fonts.
