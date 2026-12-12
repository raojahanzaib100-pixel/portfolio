# Rao Jahanzaib — Portfolio

Portfolio of Rao Jahanzaib — WordPress developer, SEO and digital marketing.
Hand-coded HTML, CSS and JavaScript — **no Bootstrap, no jQuery,
no AOS, no icon font, no build step.** Drop the folder on any static host and it works.

**Live:** _(add your URL here once deployed)_

---

## Run it locally

Just open `index.html` in a browser — there is nothing to install or compile.

For a proper local server (so `fetch`, the manifest and relative paths behave exactly as in production):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## Folder structure

```
.
├── index.html              single page, all content
├── css/style.css           design system + every component
├── js/main.js              ~120 lines, progressive enhancement only
├── assets/
│   ├── profile.webp/.jpg   portrait (colour-corrected)
│   ├── <project>.webp/.jpg 16:10 project screenshots
│   ├── og-cover.jpg        1200×630 social preview card
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png, icon-512.png
├── Rao-Jahanzaib-CV.pdf    one-page CV
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── netlify.toml            headers + caching for Netlify
├── _headers                same, for hosts that read _headers
└── .gitignore
```

---

## Before you publish — 3 required edits

### 1. Set your real domain

`https://raojahanzaib.dev` is a **placeholder**. Replace it everywhere:

```bash
# macOS
grep -rl 'raojahanzaib.dev' . | xargs sed -i '' 's|https://raojahanzaib.dev|https://YOUR-REAL-DOMAIN|g'

# Linux / Git Bash
grep -rl 'raojahanzaib.dev' . | xargs sed -i 's|https://raojahanzaib.dev|https://YOUR-REAL-DOMAIN|g'
```

It appears in `index.html` (og:url, og:image, canonical, twitter:image, JSON-LD),
`sitemap.xml` and `robots.txt`.

**This matters:** if `og:image` is not an absolute URL on your real domain, LinkedIn will
show no preview card when you share the link.

### 2. Check every outbound project link

Open each one and confirm it still resolves. If a client site is gone, delete the
`Visit site` link from that card and leave only `Screenshot`, then change the status pill
to `Offline`.

| Card | Link in the HTML |
|---|---|
| Dream Weavers | `https://dreamweaver99.netlify.app` |
| Filmora-type | `https://filmora-type.netlify.app` |
| Wood Black Car Service | `https://woodblackcarservice.com` |
| Antworks Deployment Agency | `https://antworks.life` |
| NDF Digital | `https://ndfdigital.co.uk` |

### 3. Replace the placeholder numbers with real ones

The four stats near the bottom (`7+`, `10+`, `5`, `5`) are counts, not results. The moment
you have a real measured number — a PageSpeed score, a Search Console traffic change, a
conversion lift — **swap one in**. One verified metric beats four round numbers.

Edit `index.html`:

```html
<div class="stat"><b class="count" data-to="94" data-suffix="">94</b><span>PageSpeed score, Wood Black</span></div>
```

(`data-to` is the number it counts up to, `data-suffix` is what follows it.)

---

## How to edit common things

| What | Where |
|---|---|
| Rotating words in the headline | `js/main.js` → `var words = [...]` |
| Accent colour | `css/style.css` → `--accent` (and the dark override below it) |
| Add a project | Copy one `<article class="project work-item">` block in `index.html` |
| Add a timeline entry | Copy one `<div class="tl-item">` block |
| Dark-mode colours | `css/style.css` → `html[data-theme="dark"] { ... }` |

### Adding a new project screenshot

Crop it to **16:10** and export WebP (quality ~80) plus a JPG fallback, ~1120 px wide:

```python
from PIL import Image
im = Image.open('new-shot.png').convert('RGB')
im = im.crop((0, 0, im.width, round(im.width * 10 / 16)))
im = im.resize((1120, 700), Image.LANCZOS)
im.save('assets/newproject.webp', quality=80, method=6)
im.save('assets/newproject.jpg',  quality=82, optimize=True, progressive=True)
```

---

## Why it is built this way

- **No CDN dependency.** The previous version hid every section behind AOS animations and
  initialised AOS inside `$(document).ready()`. If jQuery or the CDN failed, the whole page
  rendered blank. Here, `[data-reveal]` is only hidden when the `.js` class is present
  (set by an inline script in `<head>`), plus there is a 4-second safety timer. **With
  JavaScript fully disabled, all 43 revealable blocks still render.**
- **Images.** WebP with JPG fallback, explicit `width`/`height` (no layout shift),
  `loading="lazy"` below the fold, `fetchpriority="high"` on the portrait.
  Total went from **2.9 MB → ~457 KB**, with ~149 KB above the fold.
- **Icons are inline SVG** in a single `<symbol>` sprite — no Bootstrap Icons font request.
- **Fonts are optional.** Plus Jakarta Sans loads non-blocking; a full system-font stack is
  the fallback, so the page never waits on (or breaks because of) Google Fonts.
- **Accessibility.** Skip link, visible focus rings, `aria-expanded` on the menu button,
  `prefers-reduced-motion` honoured everywhere, project captions sit on solid backgrounds
  instead of over screenshots.
- **SEO.** Open Graph + Twitter cards, canonical, `Person` + `ProfilePage` JSON-LD,
  sitemap and robots.

---

## Browser support

Evergreen Chrome, Edge, Firefox and Safari. Uses `color-mix()`, `aspect-ratio` and CSS
nesting-free modern syntax — all supported since 2023. Older browsers degrade gracefully
(flat colours, no animations); nothing becomes unreadable.
