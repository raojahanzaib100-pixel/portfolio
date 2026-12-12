# Deploy + LinkedIn launch guide

Order matters. Do steps 1–4 before you post anything.

---

## Step 1 — Pick your URL first

Your `og:url`, canonical and sitemap all need the final address, so decide now.

| Option | Looks like | Cost | Verdict |
|---|---|---|---|
| GitHub Pages (project repo) | `raojahanzaib100-pixel.github.io/portfolio` | free | Works, but long and looks temporary |
| GitHub Pages (user repo) | `raojahanzaib100-pixel.github.io` | free | Better — name the repo `raojahanzaib100-pixel.github.io` |
| Netlify | `raojahanzaib.netlify.app` | free | Good — short, instant HTTPS, deploys on every push |
| **Own domain** | `raojahanzaib.dev` | ~$12/yr | **Best.** This is the one recruiters respect |

If budget allows, buy the domain (Namecheap, Cloudflare Registrar, Porkbun) and point it at
Netlify. It is the single cheapest credibility upgrade available to you.

---

## Step 2 — Do the find-and-replace

```bash
cd portfolio
grep -rl 'raojahanzaib.dev' . | xargs sed -i 's|https://raojahanzaib.dev|https://YOUR-REAL-DOMAIN|g'
grep -r 'raojahanzaib.dev' .    # should print nothing
```

(On macOS use `sed -i ''` instead of `sed -i`.)

---

## Step 3 — Push to GitHub

Your existing repo is 9 months out of date. Replace its contents:

```bash
cd portfolio                      # this folder
git init
git add .
git commit -m "Rebuild: hand-coded, no CDN dependency, 2.9MB -> 457KB, OG tags, dark mode"
git branch -M main
git remote add origin https://github.com/raojahanzaib100-pixel/portfolio.git
git push -u origin main --force   # --force only because you are replacing the old version
```

Then on the repo page click the ⚙️ next to **About** and fill in:

- **Description:** `Personal portfolio — hand-coded HTML/CSS/JS, no framework. WordPress & frontend developer, technical SEO.`
- **Website:** your live URL
- **Topics:** `portfolio` `html` `css` `javascript` `wordpress` `seo` `responsive`

An empty About box on a developer's pinned repo is a wasted first impression.

---

## Step 4 — Deploy

### Netlify (recommended — 2 minutes)

1. Go to **app.netlify.com** → *Add new site* → *Import an existing project* → GitHub → pick `portfolio`.
2. Build command: **leave empty.** Publish directory: `.`
3. Deploy. `netlify.toml` applies the security headers and caching automatically.
4. *Site settings → Change site name* → `raojahanzaib` → you get `raojahanzaib.netlify.app`.
5. Own a domain? *Domain management → Add custom domain* → follow the DNS instructions. HTTPS is automatic.

Every `git push` after this redeploys on its own.

### Or GitHub Pages

*Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save.*
Live in about a minute.

---

## Step 5 — Verify before you share the link

Do not skip this. Run each check and fix anything that fails.

| Check | Where | Looking for |
|---|---|---|
| LinkedIn preview card | `linkedin.com/post-inspector` — paste your URL | Your og-cover image + title appear. If not, hit **Inspect** again to clear LinkedIn's cache |
| WhatsApp / Facebook preview | `developers.facebook.com/tools/debug` | Same image renders |
| Speed | `pagespeed.web.dev` | Aim 90+ mobile. Screenshot this — you will use it in the post |
| Mobile | Open on your own phone | Email and phone number visible, hamburger works, cards readable |
| No-JS | DevTools → Settings → Debugger → *Disable JavaScript* → reload | **Every section still visible.** This is the bug that was fixed |
| Dark mode | Click the ☀/🌙 button | Readable, refresh keeps your choice |
| Links | Click every project link | No 404s |
| Schema | `search.google.com/test/rich-results` | `Person` detected, no errors |

Then submit the site in **Google Search Console** (add property → verify → submit
`sitemap.xml`). You are an SEO person; indexing your own site is the obvious move.

---

## Step 6 — Update LinkedIn

### Headline (220 characters)

```
WordPress Developer | SEO & Digital Marketing | WooCommerce, Elementor, Analytics — I build business websites and grow their traffic
```

Alternatives, depending on the role you are chasing:

- Agency / marketing roles: `WordPress Developer & Digital Marketer | SEO, WooCommerce, Social Media — one person for the whole website`
- Pure SEO roles: `SEO Specialist & WordPress Developer | On-page, Technical SEO, Schema, GA4 — Multan, remote`

Avoid the word "Expert". It invites a test. "Developer" and "Specialist" describe the job without
making a claim about depth, and nobody has ever been rejected for *not* calling themselves an expert.

### Featured section

*Profile → Add profile section → Recommended → Add featured → Link.*
Paste your URL. LinkedIn pulls the og-cover automatically — that is why step 5 matters.
Pin the CV PDF next to it as a second featured item.

### About section

Open with what you do and who for, not with "passionate". Put the URL in plain text on its
own line near the end — it is not clickable there, but people copy it.

### Settings

- **Open to work** → remote + hybrid, recruiters only (or publicly if you are actively looking).
- **Custom profile URL** → already clean: `linkedin.com/in/rao-jahanzaib100` ✓
- **Contact info** → add the website and your GitHub.

---

## Step 7 — The launch post

LinkedIn suppresses reach on posts with external links in the body. So:

**Put 3–5 images in the post. Put the link in the first comment.**

Images to use, in order:

1. The before/after page-weight or PageSpeed screenshot (strongest hook)
2. Desktop homepage screenshot
3. The work section
4. Mobile screenshot
5. Dark mode

### Draft copy

> I rebuilt my portfolio this week and deleted every framework in it.
>
> The old one loaded jQuery, Bootstrap, AOS and an icon font from three different CDNs.
> It also had a bug I only found by testing it on a locked-down network: every section was
> hidden behind a scroll animation, and the code that revealed them ran inside jQuery's
> ready handler. If jQuery didn't load, the page was blank. Not broken — blank. A visitor
> would just leave.
>
> So I started over:
>
> → No framework. Hand-written CSS and ~120 lines of plain JavaScript
> → 2.9 MB → 457 KB (WebP, lazy loading, no icon font)
> → Works completely with JavaScript disabled
> → Dark mode, keyboard navigation, skip link
> → Open Graph, JSON-LD schema, sitemap — the SEO I do for clients, applied to my own site
>
> The lesson I keep relearning: an animation that hides content is a liability until you
> have tested what happens when it fails to run.
>
> Link in the comments 👇 Would genuinely like feedback from the devs here.

Then immediately comment: `Live here: https://YOUR-DOMAIN` plus
`Code: https://github.com/raojahanzaib100-pixel/portfolio`

### When to post

**Tuesday–Thursday.** Avoid 9 AM–12 PM Eastern (6–9 PM your time) — that window is the most
crowded. Mid-morning Pakistan time works well for Gulf clients, late evening PKT catches
UK and US mornings.

### For the next 90 minutes after posting

Reply to every comment. Early engagement is most of what decides reach. Do not edit the
post in the first hour.

---

## Step 8 — Keep it alive

| When | Do |
|---|---|
| Every new project | Add a card the same week. A portfolio last updated 9 months ago says more than its contents |
| Monthly | Check Search Console for errors and impressions |
| Quarterly | Re-run PageSpeed; update the CV date and any new certification |
