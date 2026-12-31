# Sadaf Fatima — Developer Portfolio

A polished, dependency-free portfolio for **Sadaf Fatima**, a full-stack web developer and Android app developer based in Rawalpindi, Pakistan.

Built as a single hand-written HTML page with self-hosted fonts, hand-written CSS and vanilla JavaScript. No frameworks, no build step and no third-party requests are required to view it.

---

## What is included

- **Home** — editorial hero, real work previews and verified portfolio highlights (3 merged PRs, 11 web builds, 3 Android builds).
- **About Me** — background as a BSCS student and developer, working style and current focus.
- **Services** — Website Development, Responsive Business Websites, Frontend Development, Full-Stack Web Applications, Android App Development and Website Maintenance.
- **Projects** — 14 real portfolio pieces: 6 featured builds and 8 archive web builds, with platform filters, screenshots/previews, technology tags and honest availability notes.
- **Open Source Contributions** — verified details and links for merged PRs [#9](https://github.com/imagine-art/CreativeWorkshop-for-Agents/pull/9), [#16](https://github.com/imagine-art/CreativeWorkshop-for-Agents/pull/16) and [#36](https://github.com/imagine-art/CreativeWorkshop-for-Agents/pull/36) in `imagine-art/CreativeWorkshop-for-Agents`.
- **Technical Skills** — frontend, backend and data, Android, and workflow/tooling, with Devicon technology marks.
- **Why Work With Me** — working principles and a four-step process (Talk, Plan, Build & test, Hand over).
- **Contact** — validated project-brief form that opens a pre-filled GitHub issue, plus a verified GitHub profile link. An optional JSON form endpoint can be enabled in `assets/js/config.js`.
- **Supporting pages** — custom `404.html`, `robots.txt`, `sitemap.xml`, `site.webmanifest` and `.nojekyll`.

### Honest presentation

- All 11 web projects are **self-contained front-end concept/demo builds** — they are not client work and do not use production backends. Interactive data, dashboards, carts and checkouts are simulated, with `localStorage` used where applicable.
- Android previews for **GPS Map**, **DriodPilot** and **Wallify** are custom UI previews reconstructed from the local Android source projects. They are clearly labelled as previews and are **not device screenshots**.
- **DriodPilot** is the only Android app with a public build in this repository (`Andriod Apps/app-debug.apk`, 12,298,083 bytes, ~11.7 MB). Its source is not published.
- **GPS Map** (source app name `MyTrackerApp`) has a locally built debug APK (not published) and no public source repository yet.
- **Wallify** is an early Compose prototype: 10 gradient/emoji wallpaper cards, title search, category chips, per-card favourites and a bottom navigation shell. Category filtering, saved favourites and downloads are not wired up. No public APK or source repository yet.
- No email address, phone number, LinkedIn URL, client testimonial, invented statistic or fake live demo is published.

---

## Project catalogue

### Featured (6)

| # | Project | Platform | What it is | Links |
|---|---------|----------|------------|-------|
| 01 | **NexaStudio** | Web concept | Creative studio site with a canvas-rendered 3D hero, filterable portfolio, pricing, team, FAQ and a client-side admin dashboard concept. HTML5, CSS3, JavaScript, Canvas. | [Live demo](Web.%20Projects/nexastudio-fullstack.html) · [GitHub](https://github.com/sadaf-fatima-dev/my-portfolio/blob/main/Web.%20Projects/nexastudio-fullstack.html) |
| 02 | **GPS Map** | Native Android | Live GPS/GNSS data, OpenStreetMap via Leaflet in a WebView, Nominatim/Photon/Overpass search, OSRM routing, saved places, SQLite history, GPX export and demo integrations for Firebase, ML Kit OCR and Retrofit. Kotlin, Jetpack Compose, Leaflet, SQLite, Firebase. | [Request source via GitHub issue](https://github.com/sadaf-fatima-dev/my-portfolio/issues/new?title=Source%20inquiry%3A%20GPS%20Map) |
| 03 | **Mango Enterprise** | Web concept | Farm-fresh mango storefront with product catalogue, build-your-own box, reviews, cart/checkout flow and a local admin view. HTML5, CSS3, JavaScript, localStorage. | [Live demo](Web.%20Projects/mango-enterprise-complete.html) · [GitHub](https://github.com/sadaf-fatima-dev/my-portfolio/blob/main/Web.%20Projects/mango-enterprise-complete.html) |
| 04 | **DriodPilot** | Native Android | Kotlin + Compose device control centre with dashboard, app manager, simulated local terminal, session automations, security shortcuts and configurable remote-pairing/API panels. | [Download debug APK](Andriod%20Apps/app-debug.apk) (11.7 MB) · [GitHub build folder](https://github.com/sadaf-fatima-dev/my-portfolio/tree/main/Andriod%20Apps) |
| 05 | **MediCare** | Web concept | Online pharmacy storefront with category browsing, search, cart, multi-step checkout, prescription-upload UI, order history, a chat-style AI pharmacist demo and an admin login flow. HTML5, CSS3, JavaScript, localStorage. | [Live demo](Web.%20Projects/medicare_complete.html) · [GitHub](https://github.com/sadaf-fatima-dev/my-portfolio/blob/main/Web.%20Projects/medicare_complete.html) |
| 06 | **Wallify** | Native Android prototype | Early Material 3 wallpaper-browser prototype (see prototype scope above). Kotlin, Jetpack Compose, Material 3. | [Request source via GitHub issue](https://github.com/sadaf-fatima-dev/my-portfolio/issues/new?title=Source%20inquiry%3A%20Wallify) |

### Archive — web builds (8)

| # | Project | Source file | Focus | Stack |
|---|---------|-------------|-------|-------|
| 07 | **Aurexa AI** | `aurexa-ai.html` | AI workspace concept with chat, voice notes and image/document panels | HTML5, CSS3, JavaScript |
| 08 | **RankNova** | `RankNova-Guest-Posting-Website-1.html` | Guest-posting and SEO growth platform with article cards and pricing | HTML5, CSS3, JavaScript |
| 09 | **Grand Palace** | `grand_palace_hotel.html` | Hotel and banquet management dashboard with bookings, rooms, billing and reports | HTML5, CSS3, JavaScript, localStorage |
| 10 | **Sweet Crumbs** | `bakery-management.html` | Bakery operations dashboard with orders, weekly sales and customer records | HTML5, CSS3, JavaScript |
| 11 | **VORTEX** | `creative-agency-1.html` | High-contrast creative agency concept with services, work and contact UI | HTML5, CSS3, JavaScript |
| 12 | **LUXE Store** | `ecommerce.html` | Dark editorial storefront concept with catalogue, wishlist, cart and multi-step checkout | HTML5, CSS3, JavaScript |
| 13 | **Lumière** | `beauty-salon-1.html` | Beauty salon concept with services, team profiles, testimonials and booking flow | HTML5, CSS3, JavaScript |
| 14 | **Pizza Hut** | `pizzahut.html` | Unofficial ordering concept with menu categories, cart, checkout and order tracking | HTML5, CSS3, JavaScript |

Each demo and its source file is in `Web. Projects/`. The original demo HTML files are preserved as-is. Some are desktop-oriented and may overflow horizontally on narrow phones; the portfolio page itself is responsive.

---

## Tech stack for this site

- Semantic HTML5, hand-written CSS (custom properties, Grid/Flexbox, container-based max widths, responsive breakpoints) and ES2015+ vanilla JavaScript.
- Self-hosted **Manrope**, **Instrument Serif** and **JetBrains Mono** (`woff2`, SIL Open Font License).
- Optimised WebP screenshots/previews (14 images, 1200×750) and a 1200×630 Open Graph cover.
- Inline SVG icons, favicon set (SVG/ICO/PNG, Apple touch icon, PWA icons) and `site.webmanifest`.
- Zero runtime dependencies. `serve.mjs` uses only Node.js built-ins.

## Run locally

Requires Node.js 18 or newer (tested on Node 24).

```bash
cd my-portfolio
node serve.mjs
# open http://127.0.0.1:4173/
```

Use another port with either form:

```bash
node serve.mjs 4174
# or
PORT=4174 node serve.mjs        # macOS / Linux
$env:PORT=4174; node serve.mjs  # Windows PowerShell
```

`serve.mjs` supports `GET`/`HEAD`, MIME types for HTML/CSS/JS/WebP/SVG/fonts/APK, trailing-slash redirects, path-traversal protection and serves `404.html` for unknown paths. Any other static server also works.

> Run from the `my-portfolio` folder (or pass its path to another static server) so the relative links in `Web. Projects/` and `Andriod Apps/` resolve.

## Contact form configuration

Edit `assets/js/config.js`:

```js
window.PORTFOLIO_CONFIG = {
  contactEndpoint: "", // optional — see below
  githubIssueUrl: "https://github.com/sadaf-fatima-dev/my-portfolio/issues/new",
  githubProfileUrl: "https://github.com/sadaf-fatima-dev"
};
```

- **Default (`contactEndpoint: ""`)** — JavaScript validates the form (required fields, email format, minimum 20-character message, 1500-character limit) and opens a new tab with a pre-filled GitHub issue in `sadaf-fatima-dev/my-portfolio`. The visitor reviews the brief and submits it while signed in to GitHub. A fallback link is shown if pop-ups are blocked.
- **Custom endpoint** — set `contactEndpoint` to a URL that accepts a JSON `POST` and returns a `2xx` response, for example a Formspree form endpoint (`https://formspree.io/f/your-form-id`). The form then sends `{ name, email, projectType, budget, message, _gotcha }` and shows success/error status inline, with GitHub as the failure fallback.
- A hidden honeypot field (`company`) silently drops obvious bots.
- **No real inbox endpoint or email address is currently configured**, so the default GitHub issue flow is the only live contact channel until a verified endpoint/email is supplied.

## Project structure

```
my-portfolio/
├── index.html                  # Single-page portfolio
├── 404.html                    # Custom not-found page
├── serve.mjs                   # Zero-dependency local preview server
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── assets/
│   ├── css/styles.css
│   ├── js/config.js            # Optional form endpoint + GitHub URLs
│   ├── js/main.js              # Navigation, filters, reveal, form logic
│   ├── fonts/                  # 4 woff2 files + SIL OFL licence texts
│   ├── icons/                  # Favicons/app icons + 16 tech SVG icons
│   └── images/
│       ├── og-cover.png
│       └── projects/           # 14 optimised WebP screenshots/previews
├── Web. Projects/              # 11 existing web demos (unchanged)
└── Andriod Apps/               # Existing DriodPilot debug APK (unchanged)
```

## SEO and metadata

- Unique title and meta description, keywords, author, theme colour and `robots` directives.
- Canonical, Open Graph and Twitter Card tags using the live GitHub Pages base URL: `https://sadaf-fatima-dev.github.io/my-portfolio/`.
- JSON-LD `Person` and `WebSite` structured data.
- One `<h1>`, ordered section `<h2>` headings, descriptive image `alt` text, lazy loading + explicit width/height for below-the-fold images, and high-priority hero image loading.
- `robots.txt`, `sitemap.xml`, web manifest and favicon set.

> The canonical, Open Graph, sitemap and manifest URLs point to `https://sadaf-fatima-dev.github.io/my-portfolio/`. If the repository name or hosting URL changes, update those files before publishing.

## Verification performed

Tested locally against `node serve.mjs` using headless Chrome (Puppeteer) and automated checks:

- **Responsive:** 1440×900, 1024×768, 768×1024, 390×844 and 360×800 — no horizontal overflow on the portfolio, no console/page errors, no failed requests, all images loaded with alt text.
- **Accessibility:** axe-core (WCAG 2.0/2.1 A + AA and best-practice rules) after scrolling through all content — **0 violations**; keyboard-operable mobile menu closes on Escape and link click, returns focus, marks the page `inert` while open, and respects `prefers-reduced-motion`.
- **HTML validation:** `html-validate` — **0 errors** on `index.html` and `404.html`.
- **Links:** 21 unique local URLs returned HTTP 200; 20 external URLs checked returned HTTP 200 (GitHub, merged PRs, upstream project site).
- **Projects:** all / Web (11) / Android (3) filters, counts, `aria-pressed` states and archive visibility verified. The DriodPilot APK path serves the 12.3 MB file.
- **Contact form:** empty, invalid and valid states verified; default flow builds a correctly URL-encoded GitHub issue with name, email, project type, budget and message; `data-inquire` links pre-fill the Android option and message; optional endpoint success and failure paths verified with a stubbed endpoint.
- **PWA/404:** `404.html` returns HTTP 404 from the local server; manifest, icons and sitemap files return 200.

The existing demo files in `Web. Projects/` were also scanned for mobile overflow. They were left unchanged to preserve the original work; several of those standalone demos exceed small viewports (worst observed: `bakery-management.html` by ~563 px at 390 px wide).

## GitHub Pages deployment

**Live site:** **https://sadaf-fatima-dev.github.io/my-portfolio/** (HTTPS enforced; plain HTTP redirects with `301`).

Deployment runs through GitHub Actions using [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):

1. Every push to `main` (or a manual `workflow_dispatch`) checks out the repository, configures Pages, uploads the repository root as the Pages artifact and deploys it with the official `actions/checkout`, `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` actions.
2. In GitHub, **Settings → Pages → Build and deployment** is set to **GitHub Actions** (`build_type: workflow`). `.nojekyll` is included so the site is served as-is.
3. All site asset links are relative, so the site works under the `/my-portfolio/` subpath. `404.html`, `sitemap.xml`, `robots.txt` and `site.webmanifest` are included in the deployed artifact.

### Live verification (31 December 2026)

The deployed site was checked with headless Chrome, axe-core and direct HTTP requests after the Pages workflow completed:

- **Page and assets:** homepage, CSS, JS, all 4 fonts, favicon/manifest files and all 14 project WebP images return `200` over HTTPS; no failed requests, no third-party requests and no console errors.
- **Responsive and accessibility:** 1440×900, 1024×768, 768×1024, 390×844 and 360×800 — no horizontal overflow, all images loaded with alt text, axe-core **0 violations**.
- **Navigation and interactions:** desktop section navigation, mobile menu open/Escape-close/link-click behaviour, project filters (14 total / 11 Web / 3 Android) and the contact form's invalid state and pre-filled GitHub issue fallback all work on the live URL.
- **Demos and download:** all 11 linked web demos return `200`; the DriodPilot APK returns `200` (`12,298,083` bytes, `application/vnd.android.package-archive`).
- **404 and SEO metadata:** an unknown path returns HTTP `404` with the custom `404.html` page; canonical, Open Graph/Twitter tags, JSON-LD, manifest, sitemap and robots.txt are present and valid.

## Known limitations / information still needed

- No verified public email address, phone number or LinkedIn profile — the site intentionally publishes only GitHub.
- No form backend is connected; configure `contactEndpoint` (e.g. Formspree) if direct email delivery is wanted.
- No public source repository or hosted APK for **GPS Map** or **Wallify**; no public source repository for **DriodPilot** (APK only).
- Android previews are source-based UI reconstructions, not emulator/device screenshots.
- Custom 404 page links use `/my-portfolio/...` paths suited to GitHub Pages; when testing locally at the server root, those links point to `/my-portfolio/` and will not resolve unless the site is served under that base path or the links are adjusted.
- Existing standalone web demos are concepts and several are not fully mobile-responsive.

## Credits and licences

- **Fonts:** Manrope, Instrument Serif and JetBrains Mono are self-hosted under the SIL Open Font License; licence texts are in `assets/fonts/`.
- **Technology icons:** [Devicon](https://devicon.dev/) (MIT licence); product names and logos are trademarks of their respective owners and are used only to identify technologies.
- **Images:** Project screenshots were captured from the existing web demos in this repository. Android preview images were created from the local Android source projects as clearly labelled UI reconstructions. The Open Graph cover and favicon were generated for this portfolio.

---

© 2026 Sadaf Fatima. Built from scratch with HTML, CSS and vanilla JavaScript.
