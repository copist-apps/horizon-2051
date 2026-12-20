# Horizon 2051

**English** · [Русский](README.ru.md)

An interactive learning simulation of how AI and robots could change human work by 2051. It covers 11 chains and 153 activities, each rated on four levels, and every activity carries NAICS and SOC codes.

| Level | Meaning | Colour |
|---|---|---|
| 0 | No AI | black |
| 1 | AI augmentation (computation, generation) | yellow |
| 2 | Partial automation (AI-guided machines) | purple |
| 3 | Full replacement of human labour | green |

**This is not a forecast and not a study.** Estimates after 2026 are options suggested by AI. The 2026 starting point is adjusted to Census Bureau survey data (a checkbox on the page turns the adjustment off). Read the in-page disclaimer before drawing any conclusion.

## What is on the map

- **Chains:** rice, livestock, fish, software with machines and games, energy, microelectronics, construction, repair, health, education, finance. Each chain runs from its start to its end and every step is split into tasks (cognitive or physical, routine or not).
- **Views:** cards, chain, matrix, sunburst, treemap and graph, plus a year slider (2026–2051) and three paces of change.
- **Filters:** by branch, NAICS sector, level, AI type (computation or machines) and free-text search.
- **Export:** CSV, Markdown, two kinds of Mermaid, JSON and a Cypher script for Neo4j, for the current selection or the whole set.
- **Language:** English or Russian, chosen from the browser language. Add `?lang=ru` or `?lang=en` to the address to override. Nothing is stored in cookies or local storage.

## Run locally

The site is static: no build step, no server code.

```bash
python3 -m http.server 8051
```

Open `http://localhost:8051/`.

## Hosting on GitHub Pages

The workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds `dist/` with the real site address and deploys it to GitHub Pages on every push to `main`. To make it work:

1. The repository must be public (GitHub Pages is not available for private repositories on a free organization plan).
2. Go to `Settings → Pages → Build and deployment → Source` and choose **GitHub Actions**.
3. Re-run the workflow (`Actions → Deploy to GitHub Pages → Run workflow`) or push a commit.

The default address is `https://<owner>.github.io/horizon-2051/`. For other hosts see [DEPLOY.md](DEPLOY.md) (in Russian).

## Files

| Path | Purpose |
|---|---|
| `index.html`, `style.css` | the page and its styles |
| `data.js` | industries, activities, tasks and the 2026 calibration to survey data |
| `core.js` | state, calculations, texts, exports |
| `views.js` | the six views |
| `app.js` | the interface |
| `dist/` | a self-contained copy for hosting (fonts alongside, social-preview tags) |
| `build_dist.py` | builds `dist/` with the public address |
| `og/` | source of the social-preview image |

## Data and method

- **Taxonomy:** NAICS 2022 and SOC 2018. Every code was checked against the official Census tables; matching a code to an activity is a judgement and can be debatable.
- **2026 baseline:** adjusted by sector using the Census Bureau's Business Trends and Outlook Survey (Nov 2025 – Jan 2026), see the working paper [CES-WP-26-25](https://www.census.gov/library/working-papers/2026/adrm/CES-WP-26-25.html), and the [Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/ai) for software. The rule and every sector's numbers are in the disclaimer. The pace (6 points a year) and the 50% threshold are assumptions.
- **After 2026:** options suggested by AI, not checked by experts.

## License

Code: [MIT](LICENSE). The fonts Onest and IBM Plex Mono are under the SIL Open Font License; the files come from Google Fonts.
