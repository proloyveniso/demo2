# VENISO website v2

A static multi-page site for VENISO, aimed at telecom operators. Plain HTML, one CSS file and one small JS file. No framework and no build step.

## Theme

**Dark, matched to the VENISO 2k27 deck.** Near-black `#111111` ground, `#1a1a1a` panels, white/near-white text, and the crimson `#c41e3a` accent. The one red that is deliberately lighter (`#ff8a80`) is used for links and icons on dark surfaces, because full crimson on near-black is too low-contrast to read.

All of it lives in `:root` at the top of `assets/css/site.css`:

| Token | Value | Used for |
|---|---|---|
| `--brand` | `#c41e3a` | accent, primary buttons, links |
| `--brand-dark` | `#e0243f` | primary button hover, error text |
| `--brand-tint` | `#2a1215` | tinted panels, tags, selected states |
| `--ink` | `#f6f6f8` | headings and primary text |
| `--body` | `#c9c9d0` | body copy |
| `--muted` | `#8f8f96` | secondary text |
| `--line` | `#2a2a2e` | hairline borders |
| `--soft` / `--soft-2` | `#1a1a1a` / `#222226` | panel fills |
| `--night` | `#0b0b0b` | footer, CTA band, dark sections |

Two notes for anyone editing this:

- **The logo needs its light chip.** `veniso-logo.png` is a crimson wordmark, so on a dark header it sits on a small `#f6f6f8` rounded chip (the deck does the same). The footer logo is reversed to white with a CSS filter instead.
- **`<meta name="theme-color">` is part of the theme.** It is `#111111` in every page so the browser chrome matches; a light value there makes a dark site look broken on mobile.

### The red glow

The identity needs a **crimson glow**, not just a crimson button. It is two pulsing radial orbs behind the hero — strong top-right, soft bottom-left — plus a third behind the CTA band, all `pointer-events:none`, clipped by their section, with `pulse-glow` (8s / 11s / 9s). `prefers-reduced-motion` stops the animation and pins the orbs at a steady opacity.

### Type

Two faces, **self-hosted in `assets/fonts/`** so the site makes zero external requests — no Google Fonts call, and no visitor IP handed to a third party:

- **Archivo** — headings and body. A single *variable* latin file (`archivo-100900.woff2`, 35 KB) covers weights 100–900.
- **IBM Plex Mono** — the utility layer: nav, buttons, eyebrows, tags, table headers, footer column headings — uppercase with tracking.

Both are **SIL OFL 1.1**; the licence texts sit beside the files (`OFL-Archivo.txt`, `OFL-IBM-Plex-Mono.txt`).

The `@font-face` blocks are at the top of `site.css`. **Watch the path**: from `assets/css/`, `url(fonts/…)` resolves to `assets/css/`+`fonts/` and 404s, after which the browser silently falls back to a system font — it must be `url(../fonts/…)`.

### The connecting-dots field

The only imagery on this site is drawn in code. `assets/js/network.js` paints a canvas behind any container marked `data-network` (the hero, the page-hero, the CTA band). It is a **topology**, not noise: a few **hubs** (operators) with spokes running out to the subscribers and services around them, faint bridges between clusters, and packets travelling hub ↔ spoke. Hubs are biased right and low, so the field is dense where there is no copy and sparse under the headline.

- ~30fps, ≤72 nodes per field, and it **pauses itself** when scrolled out of view or when the tab is hidden;
- `prefers-reduced-motion: reduce` draws **one static frame** and never animates;
- no image file, no dependency, no request — the site still makes **zero external calls**;
- attach it to another container by adding `data-network="anything"` and including the script.

It is deliberately quiet: hairlines 5–14% alpha, dots 12–46%, node drift of a few pixels per **minute**, packets taking 26–50 s to cross a route.

**Verify it by measurement, not by eye.** Presence is a *diff* question: a sparse faint layer barely moves the mean luminance of a whole hero, so a mean/sd check calls a working layer "blank". The gate instead measures what fraction of pixels changed and by how much — expect roughly 1–9% changed with a peak delta of 80–110.

## Page map

| Page | File |
|---|---|
| Home | `index.html` |
| Solutions overview | `solutions.html` |
| Gaming VAS | `gaming-vas.html` |
| TOPDOC mHealth | `topdoc.html` |
| VPLAY video OTT | `vplay.html` |
| MTRUSS billing | `mtruss.html` |
| Portal ZERO | `zero-rated-portal.html` |
| APTIFUN content | `aptifun.html` |
| VENISO SDP | `sdp.html` |
| Custom builds | `bespoke-apps.html` |
| Case studies | `case-studies.html` |
| About (with security section) | `about.html` |
| Contact (form with product picker) | `contact.html` |
| MUDGAMES for partners | `mudgames.html` |
| Privacy, terms, cookies, 404 | `privacy.html`, `terms.html`, `cookies.html`, `404.html` |

Product page file names match v1, so existing links keep working.

## Deploy on GitHub Pages

1. Copy everything in this folder to the root of the repository (for example `proloyveniso/demo`), replacing the v1 files. Remove the v1 `assets/web`, `assets/icons` and `_build` folders if you no longer need them.
2. Commit and push to the branch GitHub Pages serves (usually `main`).
3. In the repository, open **Settings > Pages** and check that the source is that branch, folder `/ (root)`.

`.nojekyll` is included so GitHub serves the files as they are. All links are relative, so the site works both at `https://<user>.github.io/<repo>/` and on a custom domain such as `veniso.com`.

To preview locally, open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit `http://localhost:8000`.

## Before going live

- **Contact form.** GitHub Pages can't receive form posts. Out of the box the form opens the visitor's email app with the enquiry filled in, addressed to business@veniso.com. To receive posts directly, create a form at a service such as Formspree, Basin or Getform and paste its endpoint into `FORM_ENDPOINT` near the top of the contact section in `assets/js/site.js`.
- **Operator logos.** The home page lists operator names as text (taken from v1). Swap them for logo images once logo use is approved. Search for `OPERATOR LOGOS` in `index.html`.
- **Case studies.** `case-studies.html` has four case studies built from figures already on v1, plus two marked placeholders. Search for `CASE STUDY SLOTS`.
- **Testimonial and leadership.** Marked slots in `index.html` (`TESTIMONIAL SLOT`) and `about.html` (`LEADERSHIP SLOT`).
- **Canonical URLs and sitemap** point at `https://veniso.com`. If the site lives elsewhere, update `SITE` in the `<link rel="canonical">` tags, `sitemap.xml` and `robots.txt`.

## Editing

- Colours, type and spacing live in the variables at the top of `assets/css/site.css`. The brand red is `--brand`.
- The header and footer are repeated in every HTML file. If you change a menu item, change it in each file (a find-and-replace across the folder works).
- Fonts load from Google Fonts (Archivo for headings, Inter for text), with system fonts as the fallback.
