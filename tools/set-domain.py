#!/usr/bin/env python3
"""Run once before uploading:  python3 tools/set-domain.py baronpalace.ps
Fills your domain into the share/SEO tags, writes sitemap.xml and robots.txt,
and makes 404.html (so /hotel etc. also work on GitHub Pages)."""
import sys, re, pathlib, datetime
if len(sys.argv) != 2: sys.exit(__doc__)
dom = re.sub(r'^https?://', '', sys.argv[1]).strip('/')
root = pathlib.Path(__file__).resolve().parent.parent
idx = root / 'index.html'
html = idx.read_text(encoding='utf-8').replace('__SITE__', dom)
idx.write_text(html, encoding='utf-8')
(root / '404.html').write_text(html, encoding='utf-8')
pages = ['', 'hotel', 'restaurant', 'suites', 'events', 'gallery', 'about', 'contact', 'faq', 'privacy', 'menu']
today = datetime.date.today().isoformat()
urls = ''.join(f'  <url><loc>https://{dom}/{p}</loc><lastmod>{today}</lastmod><priority>{"1.0" if not p else "0.8"}</priority></url>\n' for p in pages)
(root / 'sitemap.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n', encoding='utf-8')
(root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: https://{dom}/sitemap.xml\n', encoding='utf-8')
print('Done for', dom)
