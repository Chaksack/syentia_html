# Syentia website — HTML / CSS / JS

A ready-to-upload static website. No build step, nothing to install.

## What's inside

```
index.html              The homepage (includes the SOC & SIEM section)
products.html           Products page: Syentia SIEM and the other Syentia products
product-*.html          One details page per product (SIEM, SmartEnterprise, AiSha, Exactscore)
404.html                "Page not found" page (most hosts use it automatically)
assets/css/styles.css   All styles — colours, fonts and spacing are variables at the top
assets/js/main.js       Your links + the mobile menu (edit this first)
assets/fonts/           Newsreader, Geist Mono + Orbitron, self-hosted (SIL Open Font License)
assets/img/             Logo (full lockup + mark-only SVG) and app icons
favicon.svg, favicon.ico, apple-touch-icon.png, og-image.png, site.webmanifest
robots.txt, sitemap.xml
```

## Before you publish

1. **Add your links.** Open `assets/js/main.js` and replace the `YOUR-…` placeholders in `SITE_LINKS`:
   - `calendly` — every "Book a call" button opens this (already set to https://calendly.com/info-xenf).
   - `x`, `instagram`, `linkedin` — the footer "Follow" column appears as soon as any one of these is set.
2. **Domain.** The site assumes `https://syentia.io`. If you publish somewhere else, search and replace
   `https://syentia.io` in `index.html`, `robots.txt` and `sitemap.xml`.

## Preview on your computer

Double-click `index.html`, or run a small local server from this folder:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Publish

Pick the option that matches your hosting:

- **cPanel / shared hosting** — File Manager → `public_html` → upload the zip → Extract, so that
  `index.html` sits directly inside `public_html`. If WordPress currently lives there, back it up first:
  this replaces it.
- **Netlify** — drag this folder onto https://app.netlify.com/drop, then add your domain under Domain settings.
- **Vercel** — run `npx vercel` in this folder (framework: Other, no build command, output directory: `.`).
- **GitHub Pages** — push the folder to a repository, then Settings → Pages → Deploy from branch.
- **AWS S3 + CloudFront** — upload the files to a bucket with static website hosting;
  index document `index.html`, error document `404.html`.

## Editing tips

- **Colours, fonts, spacing:** the variables at the top of `assets/css/styles.css`
  (`--teal` is the main button colour, `--navy` the footer and announcement bar).
- **Text:** edit `index.html` directly — each section is marked with a comment.
- **Stats:** the "Track record" section of `index.html`.
- **Logo:** the header and footer use an inline `<svg class="brand-logo">` (also in `404.html`);
  its navy follows the text colour, so the footer shows it light on dark. Standalone copies:
  `assets/img/logo.svg` and `assets/img/logo-mark.svg`.
- **Contact details:** the email and phone numbers appear in the Contact section and the footer of `index.html`.
