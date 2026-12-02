# SEO Audit — ecofriendlypests.com

**Date:** 2 Dec 2026 · **Scope:** live site (https://ecofriendlypests.com) + this Next.js codebase · **Goal stated:** get all pages ranking

## How this was checked

| Evidence | What it covers |
|---|---|
| `robots.txt`, `/sitemap.xml`, `/llms.txt` fetched live | 3,515 URLs in the sitemap |
| Random sample of **265 live pages** + every core page, parsed for status, title, description, canonical, robots, H1/H2, word count, JSON-LD, links, images, response time | ~7.5% of the sitemap, all templates |
| Redirect / 404 tests (http, www, trailing slash, `.php`, unknown URLs) | Host and URL hygiene |
| Code review: `app/layout.tsx`, `proxy.ts`, `lib/sitemap.ts`, `lib/site.ts`, `next.config.ts`, `app/legacy-pages.json`, `SEO-CHANGES.md` | Root causes |

**Not available (limits of this audit):** no Google Search Console, Analytics or server logs, so this audit **cannot say how many pages are indexed or getting impressions**. PageSpeed Insights quota was exhausted, so there are no lab/CrUX Core Web Vitals numbers. Duplication was measured on full visible text (including header/footer) of the sample, not on every page.

---

## The short version

The technical foundation is good (correct 404s, redirects, self-canonicals, unique titles, single H1, server-rendered HTML). **The main risk to rankings is the size and shape of the page inventory, not on-page tags.**

About 3,500 of the site's URLs are templated "service + locality" or "keyword near me" pages, and several of them often target the same search. Google's spam policies on **doorway pages** and **scaled content abuse** cover this pattern, and when Google acts on it, it can hold back the whole site, homepage and core service pages included.

So "make all pages rank" is not a realistic or safe target for this site. A better target is to get the **right** pages ranking (core services, real service areas, and the Google Business Profile) and to merge or remove the rest.

---

## P0 — Fix first (ranking blockers and site-wide risk)

### 1. Thousands of near-duplicate location pages (doorway / scaled-content risk)
- `legacy-pages.json` publishes **3,356** pages, plus **120** `/services/{service}-in-{area}` pages and **20** `/service-locations/{area}` pages. Families: pest-control (1,754), herbal (315), honey-bee (313), dog-ticks (312), termite, mosquito, wood-borer, cockroach, commercial…
- In the sample, pages in the same family share **~50% of their 5-word phrases** (mean 0.42–0.53, max 0.65) and use the **same 15-H2 skeleton** ("What we see in X", "Signs of household pests in X homes", "How much does pest control cost in X?"…). Only the place name and seeded paragraph variants change.
- Some pages target places you don't serve or can't pin down: `regions.ts` has an **"Outside Maharashtra"** region, and `/pest-control-sector-11` has the H1 "Pest Control in Sector 11" with no city (there are dozens of Sector 11s in Navi Mumbai).
- Micro-locations (individual societies, roads, colonies, e.g. `pest-control-swapna-ghar-society-andheri-east`) are unlikely to have search demand of their own.

**Recommendation:** split the inventory into three tiers.
1. **Keep and make genuinely local** (roughly 30–80 areas where you actually work and get leads): add facts only you have, such as jobs done there, before/after photos, reviews from customers in that area, building types, and response time from your nearest technician.
2. **Merge**: 301-redirect society/road/colony/sector pages to their parent area page (for example, all Andheri East micro-pages → the one Andheri East page).
3. **Remove or noindex**: pages outside the service area and ambiguous places.

Use Search Console impressions and leads per URL to decide which pages go in tier 1.

### 2. Keyword cannibalisation: several URLs per search
Example for **"pest control Andheri West"**:

| URL | Title |
|---|---|
| `/pest-control-andheri-west` | Pest Control in Andheri West |
| `/service-locations/andheri-west` | Pest Control in Andheri West \| Herbal & Odorless |
| `/pest-control-andheri` | Pest Control in Andheri |
| `/herbal-pest-control-andheri-west` | Herbal Pest Control in Andheri West |

The same thing happens for termite (`/termite-pest-control-andheri` vs `/services/termite-control-in-andheri-west`) and cockroach. Each URL has a self-canonical, so Google has to pick one and the signals are split.

**Recommendation:** choose **one URL system** for service+area (suggested: `/services/{service}-in-{area}` for service pages, plus one area hub per locality) and 301 everything else into it. Treat "herbal pest control" as a section on the main page rather than a parallel set of 315 pages.

### 3. 48 "near me" keyword-variant pages
There are 25 termite pages alone: `termite-control-near-me`, `termite-pest-control-near-me`, `best-termite-control-near-me`, `termite-exterminator-near-me`, `top-termite-companies-near-me`, `termite-%26-pest-control-near-me`… These are textbook doorway pages: one page per keyword wording for the same intent. "Near me" searches are answered by the Map Pack and GBP, not by a URL containing "near-me".

**Recommendation:** 301 all of them to their service page (`/services/termite-control`, etc.).

### 4. Junk / malformed URLs live and in the sitemap
13 malformed slugs in `app/legacy-pages.json`, all returning 200 and all listed in the sitemap:
- `pest-control-shere%20-%20Copy%20(81)` → live title **"Pest Control in Shere Copy (81)"** (a leftover file copy), and its canonical is encoded differently from its sitemap URL
- Spaces: `commercial-pest-control%20masjid-bunder`, `mosquito-pest-control-sandhurst%20-road`
- Upper case: `pest-control-Shirdhon`, `pest-control-sector-34a-Kharghar`, `…-charkop-Kandivali-west`, `…-in-Pandurang-Ashram-Marg`
- Apostrophes / `&`: `land%27s-end-bandra`, `st-anthony%27s-road`, `teacher%27s-colony`, `termite-%26-pest-control-near-me`

**Recommendation:** delete the "Copy (81)" page (return 410 or 301 it to its parent). 301 every other one to a clean lowercase-hyphen slug.

---

## P1 — Crawl and performance

### 5. Uncached pages are very slow (10–18 s)
- Cached pages respond in **0.4–1.7 s**. In the sample, **8 of 265 pages took 12–18 s** (for example `/mosquito-pest-control-bavdhan` 17.9 s, `/pest-control-curry-road` 16.2 s, `/site-map-14` 9.9 s), and the same URLs were fast on a second request. That's the first-render (cache-miss) cost.
- With 3,500 URLs and hourly revalidation, Googlebot will often hit uncached pages. Slow responses make Google lower its crawl rate, so new and updated pages get discovered more slowly.
- Likely causes in code:
  - `proxy.ts` makes an uncached `fetch` to `/api/redirects/lookup` (`cache: "no-store"`) **before every page request**. On `/services/*` it can also fetch `/api/services`.
  - `app/layout.tsx` loads all services, menu, locations and reviews on every page.
- **Recommendation:** load redirect rules once and cache them in memory or Edge Config (refresh them when an admin saves), use a much longer revalidate (for example a day) for the static legacy pages, and prerender the top pages at build time. Shrinking the inventory (P0 #1) also helps directly.

### 6. Heavy HTML on every page
- Median page HTML is **466 KB**; the homepage is 624 KB and `/services` is **1.28 MB**.
- On a location page, about **210 KB is the React/RSC payload** (content sent twice) and **34 KB is JSON-LD**.
- The homepage eager-loads 27 service-card images (`loading="eager"`), which competes with the hero image for LCP on mobile.
- **Recommendation:** lazy-load below-the-fold images, render less of the catalogue on `/services` and the homepage, trim the JSON-LD (see #9), and keep large static sections as server-only components.

### 7. Sitemap setup
- One 3,515-URL file. Legacy pages (95% of URLs) have **no `<lastmod>`**. `priority` and `changefreq` are ignored by Google.
- `/about` appears early with priority 0.6, because the legacy entry wins the de-duplication over the static entry.
- **Recommendation:** use a sitemap index split by page type (`sitemap-core.xml`, `sitemap-services.xml`, `sitemap-areas.xml`, `sitemap-guides.xml`). Search Console then shows the indexing rate **per segment**, which is the quickest way to see whether Google is rejecting the location pages. Add a real `lastmod` and list only the pages you keep after P0.

### 8. www redirect is temporary
`https://www.ecofriendlypests.com/` → **307** (temporary). Change it to a permanent 308/301 in Vercel → Domains. `http://` → `https://` is already 308 ✔.

---

## P2 — Local SEO, structured data, trust

### 9. Structured data: too much, and partly not usable
- Every page carries the full Organization + LocalBusiness + OfferCatalog (every service) + AggregateRating + FAQPage + HowTo + Speakable graph (about 34 KB).
- Google does **not** show review stars for a business's own reviews of itself (LocalBusiness/Organization). It limits **FAQ** rich results to authoritative government and health sites, has **stopped showing HowTo** rich results, and supports **Speakable** only for news publishers. None of this is penalised, but it adds weight for no gain.
- **Recommendation:** put the full LocalBusiness on the homepage and `/contact`. On other pages, reference it by `@id` and keep only `WebPage`, `BreadcrumbList`, `Service` (and `FAQPage` if you like, as it still helps AI answers read the page).

### 10. Google Business Profile is the biggest local lever, and it isn't connected
- `lib/site.ts`: `sameAs: []` is empty and `geo` is an approximate Dahisar coordinate.
- For "pest control in {area}" searches, the **Map Pack** usually sits above the organic results. Its ranking depends on GBP (category, reviews, proximity, photos), not on how many location pages the site has.
- **Recommendation:** add the real GBP, Justdial, Facebook and Instagram URLs to `sameAs`, set the exact GBP pin, and make sure the name, address and phone are identical on the site, GBP and directories. Ask every customer for a Google review. Consider a separate GBP only where you have a real staffed address (Thane, Navi Mumbai…).

### 11. Unsupported claims (trust, and conflicts with your own policy)
`SEO-CHANGES.md` says "no invented prices, stats or guarantees", but live copy says:
- "100% safe, odorless, and **guaranteed**" (`/contact` description, `app/manifest.ts`)
- "**1000+** commercial and residential clients" vs "**850+ businesses and 1000+ homes**" vs "Join **1000+ businesses**" (`app/clients/page.tsx`, three different numbers)
- "5-Yr Warranty" in a service title

Pest control is a health and safety topic, so Google's quality raters judge trust strictly here. Use numbers you can back up, keep them consistent, and change "100% safe" to accurate wording (for example "low-toxicity, approved chemicals").

### 12. Empty blog is indexed
`/blog` has **0 posts** (705 words of shell + FAQs) but is in the sitemap. Either publish real articles (the 9 legacy guides could be moved under `/blog/`) or add `noindex` until there are posts.

### 13. On-page details
- Generic H1s: `/contact` "Get In Touch With Us", `/testimonials` "What our customers say", `/clients` "Our Esteemed Clients". Include the service + city.
- Titles over 60 characters on 13 of 265 sampled pages. Descriptions over 160 on `/services` (177), `/service-locations` (173) and `/about` (165).
- `/site-map-1` … `/site-map-14` HTML sitemap pages (~290 links each) are indexable. Set them to `noindex, follow`: they help crawling but have no value as search results.
- `/services` has 135 images, 133 with empty `alt`. Empty alt is fine for decorative cards, but descriptive alt on the main service images helps image search.

---

## What's already right ✔
- HTTPS; `http` → `https` 308; trailing slash → 308; `.php` → clean URL 308
- Unknown URLs return a real **404** (no soft 404s)
- All 265 sampled pages: status 200, **self-referencing canonical**, exactly **one H1**, no `noindex`, **no duplicate titles or descriptions**
- Content is server-rendered (visible without JavaScript)
- `robots.txt` correct (admin/api blocked, sitemap declared); `llms.txt` present
- Self-hosted font, AVIF/WebP images, security headers

---

## Suggested order of work

| # | Action | Effort | Owner |
|---|---|---|---|
| 1 | Connect Search Console: check **Pages → indexed vs "Crawled/Discovered – not indexed"** for the location URLs. That gives the baseline for everything else | 15 min | Site owner |
| 2 | Fix junk URLs (#4), www 307 → 308 (#8), empty blog noindex (#12), HTML sitemap noindex (#13) | Small | Dev |
| 3 | GBP: `sameAs`, exact pin, review drive (#10) | Small + ongoing | Owner |
| 4 | Decide the URL system and the page tiers (#1, #2, #3), then build a 301 map and cut the sitemap down | Medium | Owner + Dev |
| 5 | Performance: cache redirect lookups, longer revalidate, lighter HTML/JSON-LD (#5, #6, #9) | Medium | Dev |
| 6 | Enrich the kept tier-1 area pages with real local proof; fix claims (#11) | Ongoing | Owner/content |
| 7 | Split the sitemap by type and track indexing per segment monthly (#7) | Small | Dev |

*No ranking outcome is guaranteed by any of these changes. Measure in Search Console before and after.*
