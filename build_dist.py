#!/usr/bin/env python3
"""Builds ./dist, a self-contained static copy of the map (no external requests).

Usage: python3 build_dist.py --url https://your-domain.example/horizon-2051/
The URL must end with a slash; it is used for absolute links in the social-preview tags.
Fonts (dist/fonts, dist/fonts.css) and dist/og.png are produced separately and kept.
"""
import argparse, pathlib, re, shutil

ap = argparse.ArgumentParser()
ap.add_argument("--url", default="__SITE_URL__", help="public address of the page, ending with /")
url = ap.parse_args().url
if url != "__SITE_URL__" and not url.endswith("/"):
    url += "/"

root = pathlib.Path(__file__).parent
dist = root / "dist"
dist.mkdir(exist_ok=True)
for f in ["style.css", "data.js", "core.js", "sky.js", "views.js", "app.js"]:
    shutil.copy(root / f, dist / f)

html = (root / "index.html").read_text(encoding="utf8")
# drop Google Fonts, use the local copy
html = re.sub(r'<link rel="preconnect"[^>]*>\n', "", html)
html = re.sub(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>\n', '<link rel="stylesheet" href="fonts.css">\n', html)
assert "googleapis" not in html and "gstatic" not in html

title = "Horizon 2051: how AI and robots are changing human work"
desc = ("An interactive learning simulation: 164 activities in 12 chains, showing where by 2051 AI helps people "
        "and where it replaces them. Estimates after 2026 are suggested by AI, not a forecast.")
alt = "Chart of the share of working time by automation level, 2026 to 2051"
meta = f'''<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Horizon 2051">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{url}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{alt}">
<meta property="og:locale" content="en_US">
<meta property="og:locale:alternate" content="ru_RU">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title}">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{url}og.png">
<meta name="twitter:image:alt" content="{alt}">
'''
html = html.replace("<title>Horizon 2051</title>\n", "<title>Horizon 2051</title>\n" + meta, 1)
assert "og:title" in html
(dist / "index.html").write_text(html, encoding="utf8")

(dist / "favicon.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#16181C"/><rect x="6" y="18" width="5" height="8" rx="1" fill="#F5C400"/><rect x="13.5" y="12" width="5" height="14" rx="1" fill="#7B3FE4"/><rect x="21" y="6" width="5" height="20" rx="1" fill="#0E8F52"/></svg>\n', encoding="utf8")
(dist / ".nojekyll").write_text("", encoding="utf8")
(dist / "_headers").write_text("/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n/og.png\n  Cache-Control: public, max-age=86400\n/*.js\n  Cache-Control: public, max-age=3600\n/*.css\n  Cache-Control: public, max-age=3600\n", encoding="utf8")
print("dist ready:", ", ".join(sorted(p.name for p in dist.iterdir())), "| url:", url)
