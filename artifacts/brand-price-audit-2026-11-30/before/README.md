# Top Web Hosting Reviews 101

An Express website with nine company reviews, 23 hosting and service guides, hosting-plan comparisons, a compression guide and public research/author pages.

Canonical domain: https://www.topwebhostingreviews101.com/

## Local development

Use a Node.js runtime with built-in `fetch` for the checks. This project was verified with the installed Node.js v26.13.1.

```sh
npm install
npm start
```

Open http://localhost:3000/. `PORT` overrides the local port.

## Content and SEO

- `data/provider-research.js`: dated source findings and billing examples.
- `data/provider-catalogue.js`: company services, features and verified plan families.
- `data/provider-editorial.js`: provider-specific editorial assessments, strengths, considerations and plan analysis.
- `data/directory-products.js`: product-specific directory cards for WordPress, VPS and WooCommerce. Existing checked offers feed the cards; additional WooCommerce records retain their own sources and billing terms. Missing prices require a quote. Category selections carry into the two-company comparison.
- `scripts/premium-design.js`: renders the approved homepage, company introductions, provider directory, plan cards and shared dark header/footer from the checked research.
- `scripts/build-premium-assets.js`: carries the approved preview styles, local fonts and image assets into the main website. It runs with `content:refresh`.
- `public/premium.css`, `public/premium-content.css` and `public/premium-fonts.css`: the violet and plum design, editorial typography, glass details and styling for the full research content. `public/design/` holds the local fonts and photography. Original editorial styles retain the base layouts for long guides.
- `public/premium.js`: responsive header navigation, instant site-search suggestions, progressive directory search/filtering, and a two-company selection carried to the comparison page. Header search uses a generated index of all 39 public pages and supports arrow keys, Enter and Escape. All nine company cards are rendered in the HTML; six are initially shown when JavaScript is available.
- `public/authority.js`: legacy deep links, FAQ behavior and service tabs. `public/brand-mark-premium.svg` is the matching favicon.
- `public/price-format.js`: shared price markup for cards, tables and live comparisons. Currency, amount and billing unit have separate visual styles while the exact source text, decimals and payment terms are preserved.
- `data/hosting-categories.js`: original category education, feature checks, buying checklists, FAQs and primary technical references.
- `scripts/hosting-directory.js`: centred search hero, category tabs, reader-benefit section and the 23 `/hosting/…` pages. Category entries match documented service families and do not reuse unrelated shared-plan prices.
- `data/bigcloudy-specialist-products.json`: six BigCloudy product highlights and 23 named tiers, checked on 21 November 2026 using the published US-dollar display. Full selected payment terms, policy conflicts and unverified checkout details are explicit. The research record is `research/bigcloudy-specialist-research-2026-11-21.json`.
- `data/specialist-categories.js`: five original guides for forex VPS, SEO VPS, n8n VPS, DMCA-ignored VPS and Magento hosting. `scripts/specialist-products.js` renders the scoped product highlights and pricing tables. Offshore VPS is highlighted on the company page without a separate guide.
- `scripts/editorial-guides.js`: research method, author/contact and compression content.
- `data/seo-pages.js`: unique page titles, descriptions, search intent and related-provider links.
- `data/site-settings.js`: the owner-confirmed canonical domain, visible site name and author details. `SITE_URL` can override the origin for a deliberate domain migration.
- `seo-site.js`: canonical, social and structured metadata, visible breadcrumbs and XML sitemap generation.
- `hosting-demo.html`: generated editorial source. Each Express response contains one visible page.

After editing content:

```sh
npm run content:refresh
npm test
npm run seo:audit
```

The generator extracts existing inline images into hashed `public/images` files without modifying their contents. Keep those generated files with the deployment. Local HTML changes appear on refresh; changes to server modules or configuration require restarting Node.

Do not change research dates without checking the sources again. BigRock global pricing is deliberately unverified. Preserve the removed renewal-rate table row and visible currency-code removal unless the owner requests another change.

## Crawl and delivery behavior

- `/robots.txt` allows the public site and points to the canonical sitemap.
- `/sitemap.xml` lists the 39 public editorial routes without tracking parameters or fragments.
- Localhost and Vercel preview responses carry `noindex`; public HTML has an indexable robots policy.
- Known uppercase or trailing-slash page variants redirect permanently to their canonical path.
- HTML supports Brotli, Gzip and identity content negotiation. Hashed images have immutable caching.
- Missing routes return HTTP 404 and `noindex`.

## Audit and publication

Read [SEO-AUDIT.md](SEO-AUDIT.md) for the page-by-page analysis, local before/after measurements and remaining live issues.

```sh
npm run seo:live
npm run seo:audit
```

`seo:live` only reads the configured public domain and updates `data/seo-live-audit.json`. It does not deploy, submit a sitemap or request search indexing. `seo:audit` uses the stored live snapshot and current local pages.

The live snapshot taken during this task showed older content and HTTP 500 responses for robots/sitemap. The local changes require deployment to the existing Vercel project before they affect that domain. `vercel.json` bundles the generated HTML, data, integrations and public assets. After deployment, rerun the public audit and check representative URLs in Search Console.

Google verification and analytics tags are preserved in `views/site-integrations.html`. Account ownership, Tag Manager contents, commercial relationships and field Core Web Vitals were not independently verified.
