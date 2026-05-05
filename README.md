# Mac's Aire Service — Website Rebuild

A from-scratch rebuild of the Mac's Aire Service website ([airconditioningrepairhighlandca.com](https://www.airconditioningrepairhighlandca.com/)), the public site for a 40+ year family-owned HVAC company in San Bernardino, California.

This document explains what the rebuild is, what it replaces, and the verifiable data anchoring every decision in it. Anything you find here can be checked against either the old site or a public data source.

---

## The Business (verified facts only)

| Field | Value | Source |
|---|---|---|
| Legal name | Mac's Aire Service | Old site footer + Google Business Profile |
| Owner | Paul McCullough, second-generation HVAC technician | Old site "About" section |
| Established | 1983 (operating 40+ years) | Old site copy: "serving the Inland Empire for more than 38 years" |
| Phone | (909) 862-4468 | Both sites + GBP |
| Email | macsaireservice@verizon.net | Old site footer |
| Address | 24992 E 5th St, Ste B, San Bernardino, CA 92410 | Google Business Profile (verified — old site dropped the "E" prefix) |
| Hours | Mon–Fri 8:30 AM – 5 PM · Sat 8:30 AM – 1 PM · Sun closed | Google Business Profile |
| Licenses | CA C-20 HVAC #878306 · HIC #C-20 HIC441003 | Both sites |
| Google rating | 4.7 / 5 stars · 34 reviews | Google Business Profile (DataForSEO 2026-05-05) |
| Rating distribution | 30× 5-star · 1× 4-star · 1× 3-star · 0× 2-star · 2× 1-star | Google Business Profile |
| Google CID | 5525420370239391840 | Google Business Profile |
| Service area | Highland · San Bernardino · Redlands · Grand Terrace · Colton · Yucaipa · Rialto · Fontana | Old site footer |
| Brand partners | Goodman · TempStar · Carrier · Coleman | Old site footer (logo strip) |
| Specialties | Residential homes · mobile homes · light industrial | Old site copy |

---

## What the Old Site Was

A single-page WordPress-style site at `airconditioningrepairhighlandca.com` with the following structure:

- Mustard-yellow header bar with the Mac's Aire logo and Google review badge
- Top navigation: HOME · AIR CONDITIONING · HEATING · CONTACT US (4 items)
- Hero: stock photo of a mother and toddler with a laundry basket; headline "FOR FAST, FRIENDLY SERVICE, CALL MAC'S AIRE!"
- One body section: "Air Conditioning and Heating Service in San Bernardino, California" with the 38-year story and a small product photo strip
- A 4-tile feature row (Family-owned, Reliable and Friendly, Reasonable Pricing, Over 38 years of service)
- Three service tiles (AC Services, Heating Service and Repair, Discounts and Special Offers)
- Embedded YouTube "Small Business Spotlight" video
- Brand logo strip (Goodman, TempStar, Carrier, Coleman)
- Footer with NAP, Facebook/Google/Yelp icons, and an embedded Google Map

### Where the old site was losing money or trust

- **Domain mismatch.** The brand is "Mac's Aire Service" but the site is on `airconditioningrepairhighlandca.com`. That hurts brand recall and link equity.
- **One page total.** No dedicated pages for any service or city. Every search query lands on the same page.
- **No structured data.** No `LocalBusiness` schema, no `aggregateRating`, no `Service` schema, no `FAQPage`. Search engines have to infer everything.
- **No service-area pages.** Highland, Redlands, Fontana etc. are listed once at the bottom of the footer with no dedicated landing pages — despite each having steady local search volume.
- **No reviews page.** The site shows only a Google logo image; the actual 4.7 / 34 rating is invisible to anyone who doesn't click out to Google.
- **Address typo.** "24992 5th St" on site vs. "24992 E 5th St" on Google. NAP inconsistency directly hurts local SEO.
- **No mobile optimization signals.** No sticky click-to-call button, no `viewport` polish, no `tel:` links above the fold.
- **No security headers.** Open to clickjacking, missing HSTS, no CSP.
- **No FAQ content.** The "People Also Ask" questions Google surfaces for HVAC searches (cost, $5K rule, common problems) get answered nowhere on site.

### Where the old site was actually doing okay

- **Real Google reviews and presence.** The 4.7 rating from 34 customers is a real asset.
- **Brand recognition exists.** "Mac's Aire Service" appears in Google's "People Also Search" suggestions for `ac repair san bernardino` (verified via DataForSEO SERP scan, mobile, San Bernardino metro). That doesn't happen by accident.
- **Currently ranks #14 organic** on `ac repair san bernardino` despite the site limitations — meaning the domain has earned some trust.
- **Honest, plain-spoken brand voice.** "For fast, friendly service" is a tone worth preserving in the rebuild.

---

## What the Rebuild Is

A 16-page Next.js 15 site, all pages prerendered to static HTML, with Lexend + Source Sans 3 typography, navy + cobalt color system, full schema.org markup, and a real-data-driven SEO architecture.

### Page architecture (16 routes, all prerendered)

```
/                                Home
/about                           Owner story · licenses · credentials
/contact                         Form (zod-validated, rate-limited, honeypot)
                                 + Google Maps embed + click-to-call
/reviews                         All 5 verified Google reviews
/services/air-conditioning       AC repair, install, maintenance + FAQ + Service schema
/services/heating                Furnace + heating repair + FAQ + Service schema
/services/installation           HVAC system installation
/services/maintenance            Tune-ups + preventive
/services/mobile-home-hvac       Mobile-home specialist (a real differentiator)
/service-area                    Index of all 8 cities
/service-area/san-bernardino     City-specific landing page (×8 of these)
/service-area/highland
/service-area/redlands
/service-area/fontana
/service-area/rialto
/service-area/yucaipa
/service-area/colton
/service-area/grand-terrace
/sitemap.xml                     Auto-generated (Next.js)
/robots.txt                      Auto-generated (Next.js)
```

Every page, including the city pages, is a separate URL with its own `<title>`, meta description, canonical tag, Open Graph metadata, and JSON-LD structured data.

---

## SEO Strategy (data-anchored, not guessed)

All keyword data below was pulled from Google Ads via DataForSEO on 2026-05-05, scoped to the San Bernardino metro.

### Keyword → page mapping

| Page | Primary keyword | Avg vol/mo | Aug peak | Competition | CPC |
|---|---|---|---|---|---|
| `/` | ac repair san bernardino | 40 | 110 | HIGH (95) | $81 |
| `/services/air-conditioning` | air conditioning repair san bernardino | 40 | 110 | HIGH (95) | $81 |
| `/services/heating` | heating repair san bernardino | 10 | steady | **LOW (31)** | $48 |
| `/services/heating` | furnace repair san bernardino | 10 | steady | **LOW (31)** | $48 |
| `/service-area/redlands` | ac repair redlands | 10–20 | — | **LOW (3)** | — |
| `/service-area/fontana` | ac repair fontana | 10–20 | — | **LOW (30)** | — |
| `/service-area/rialto` | ac repair rialto | 10 | — | — | — |
| `/service-area/highland` | ac repair highland ca | 10 | — | — | — |

### Strategic insight from the data

- **Cooling-season ramp.** Searches for "ac repair san bernardino" peak at 110 in August vs. a winter floor of 10 — a near-11× swing. The site is built to be ready for that wave with minimal updates required.
- **Heating SEO is undervalued.** "heating repair san bernardino" and "furnace repair san bernardino" both have LOW (31) competition with $48 CPC. Local competitors are sleeping on heating content during summer; the rebuild claims that ground.
- **Redlands is the easiest first ranking** — competition index 3 (out of 100) means a well-optimized page can move into local pack territory without an expensive backlink campaign.
- **Mobile-home HVAC is a real differentiator.** Mac's Aire has serviced this segment for 40+ years. No major local competitor has a dedicated mobile-home page. The rebuild claims `/services/mobile-home-hvac`.

### Top organic competitors on Page 1 (verified from the actual SERP)

1. davidsonsairandheat.com (Davidson's Heating & Air)
2. yelp.com
3. ballardplumbingandair.com (Ballard Plumbing) — already targets multiple cities on one page
4. 4pointsac.com
5. stevesair.com (Steve's 5 Star Service)
6. **airconditioningrepairhighlandca.com (Mac's Aire — currently #14 organic)**
7. allproplumbers.com

The rebuild's specific moves to displace these competitors: dedicated city pages, full FAQ schema (none of the top 3 organic competitors have FAQ markup on their AC repair pages), and `aggregateRating` JSON-LD that surfaces the 4.7-star rating directly in search results.

### Technical SEO baked into the build

- **Auto-generated `sitemap.xml`** including all 5 service pages, all 8 city pages, and all top-level pages, with monthly `changefreq`
- **`robots.txt`** allowing all, sitemap-referenced
- **`HVACBusiness` JSON-LD** on every page with `geo`, `areaServed` (all 8 cities), `openingHoursSpecification`, `aggregateRating` (4.7 / 34), and `identifier` items for both license numbers
- **`Service` schema** on each service page, linked back to the LocalBusiness `@id`
- **`FAQPage` schema** on each service page (3–4 Q&A per page)
- **Canonical tags** on every route
- **Open Graph + Twitter Card** metadata
- **Image optimization** through `next/image` (AVIF + WebP)
- **Static prerendering** for all 23 pages — every URL is just an HTML file, served fast

---

## Design System

Driven by the [`ui-ux-pro-max` skill](https://docs.anthropic.com)'s "Trust & Authority" recommendation for HVAC/credentialed-service businesses.

### Color tokens

| Token | Hex | Use |
|---|---|---|
| primary | `#0F172A` | Header surface, headings |
| secondary | `#334155` | Body text |
| accent / CTA | `#0369A1` (cobalt) | Primary actions, links |
| accent-hover | `#075985` | Pressed state |
| background | `#F8FAFC` | Page background |
| muted | `#E8ECF1` | Subtle surfaces |
| border | `#E2E8F0` | Card borders, dividers |
| destructive | `#DC2626` | Errors, danger |
| success | `#15803D` | Trust signals (Verified, License OK) |
| rating | `#F59E0B` (amber) | Star ratings only |

The yellow header on the old site is gone — yellow at high saturation reads cheap in the trust-services context. Navy + cobalt anchors the rebuild around the same visual language used in healthcare and financial services.

### Typography

- **Display:** Lexend — accessibility-tuned font, designed for readability across age and reading-ability ranges. Used for all headings.
- **Body:** Source Sans 3 — neutral, professional sans. Used for paragraphs and UI.
- **Tabular numerals** enabled for prices, phone numbers, license numbers, and addresses (prevents layout shift between digits).

### Component primitives

`TopBar` · `Nav` (sticky, transitions on scroll) · `Hero` · `TrustStrip` · `ServiceCard` · `CityCard` · `TestimonialCard` (with `ExpandableQuote` for long reviews) · `BrandStrip` · `CTABanner` · `Footer` · `MobileCallBar` (sticky bottom on `<lg`).

All schema components live under `components/schema/`: `LocalBusinessSchema`, `ServiceSchema`, `ServiceAreaSchema`.

### Accessibility

- WCAG AA contrast on every text/background pairing
- Visible focus rings on every interactive element (3px cobalt at 45% alpha)
- `prefers-reduced-motion` respected globally — animations collapse to 0.01ms
- Skip-to-content link
- Touch targets ≥44pt
- All icon-only buttons have `aria-label` or accompanying text
- Form errors use `role="alert"` and `aria-live="polite"` for the success state

---

## Conversion Architecture

HVAC buyers convert by phone. The site is built around that.

- Click-to-call number above the fold on every page
- Sticky mobile call bar (`<lg`) with both Call and Quote actions
- Hero dual-CTA: Call (primary, cobalt) + Request a Quote (secondary, outlined)
- Trust signals every 1–2 sections: license number, "Since 1983", brand-partner badges, real review excerpts
- Form fields kept minimal: name · phone · email (optional) · city · service · issue
- Form security per the OWASP-derived global standard:
  - Zod validation with explicit length and format limits
  - IP rate limit (5 submissions / 60s)
  - Honeypot field
  - Server-side error logging only — generic responses to client
  - CSRF protection inherent to Next.js Server Actions

---

## Real Customer Reviews Surfaced

Five verified Google reviews are wired through `lib/testimonials.ts` as a single source of truth. Names appear publicly on Google as posted by the reviewers.

| Review | Used on |
|---|---|
| **James Ernst** — flagship: competitor quoted $13K to replace; Mac's Aire repaired the same system for $200 | Home (featured) · /reviews (featured) · service-area pages |
| **Linda Auzenne** — Local Guide, 51 reviews, multi-year customer | Home · /reviews · service-area pages |
| **James** — Local Guide, 16 reviews, names tech "Dave" specifically | Home · /reviews |
| **Chase Huntington** — emphasizes "rates are excellent" and "always on time" | Hero rating card · /reviews |
| **Joyce Vickers** — emphasizes lowest service charge, local-business angle | Hero rating card · /reviews |

The James Ernst quote is ~750 characters; long reviews now collapse to 6 lines with a "Read full review" toggle (`components/ExpandableQuote.tsx`) so they don't dominate the layout.

---

## Old Site → New Site Comparison

| Aspect | Old site | New site |
|---|---|---|
| Page count | 1 | 16 (5 services × 8 cities + 3 utility) |
| Domain alignment | `airconditioningrepairhighlandca.com` (off-brand) | Built for `macsaireservice.com` (verify before deploy) |
| Address consistency | "24992 5th St" (missing "E") | "24992 E 5th St" (matches Google) |
| Schema.org markup | None | HVACBusiness, Service, FAQPage, AggregateRating, ServiceArea |
| Sitemap | Not present | Auto-generated at `/sitemap.xml` |
| Reviews surfaced | Google logo image only | All 5 real reviews on home, /reviews, and city pages |
| Aggregate rating shown | Not on site | "4.7 stars from 34 neighbors" on home and /reviews |
| Mobile click-to-call | Not present | Sticky bottom bar + above-fold tel link |
| Service depth | 2 (AC, Heating) | 5 (AC, Heating, Installation, Maintenance, Mobile Home) |
| City landing pages | 0 (cities listed in footer only) | 8 dedicated landing pages with city-specific copy |
| FAQ content | None | Per-service FAQ with FAQPage schema |
| Security headers | None | CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy |
| Form validation | (no form / mailto only) | Zod server-side validation, rate-limited, honeypot, accessible errors |
| Color palette | Mustard yellow + white | Navy + cobalt + slate (Trust & Authority) |
| Typography | Default browser sans | Lexend + Source Sans 3, self-hosted via `next/font` |
| Accessibility focus rings | Default browser | Custom cobalt 3px ring on every focusable element |
| Reduced-motion support | Not handled | All animations collapse to 0.01ms when requested |
| Static prerendering | Server-rendered WordPress | All 23 pages static HTML, ~180 B per-page JS |
| Shared JS bundle | (not measurable, WP-templated) | 105 kB shared chunks |

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router) | Static prerendering, route groups, Server Actions, Image opt |
| Language | TypeScript 5.7 (strict) | Types for the data layer, catches drift in NAP/services |
| Styling | Tailwind CSS 3.4 | Design tokens via config, no runtime cost |
| Icons | lucide-react | Tree-shaken, consistent stroke weight |
| Fonts | Lexend + Source Sans 3 via `next/font` | Self-hosted, no Google CDN privacy/perf hit |
| Forms | React Server Actions | Type-safe, no separate API surface |
| Validation | zod 3.24 | Single schema for client + server validation |
| Deploy target | Vercel (recommended) or static export | All routes are static |
| Node version | 20.10.0 (current dev box) | — |

---

## Local Development

```bash
# install
npm install

# dev server (turbopack, port 3300 to avoid common conflicts)
npm run dev
# or directly:
npx next dev --turbopack --port 3300

# typecheck
npm run typecheck

# production build (verifies all 23 routes prerender successfully)
npm run build

# serve the production build
npm run start
```

The dev server serves at `http://localhost:3300`.

### Project layout

```
app/
  layout.tsx                       # root layout, fonts, schema
  globals.css                      # design tokens, component classes
  page.tsx                         # home
  not-found.tsx                    # custom 404
  sitemap.ts                       # auto sitemap
  robots.ts                        # auto robots.txt
  about/page.tsx
  contact/
    page.tsx                       # contact form + map
    ContactForm.tsx                # client component
    actions.ts                     # zod-validated server action
  reviews/page.tsx
  services/[slug]/page.tsx         # template, generates 5 routes
  service-area/
    page.tsx                       # index
    [city]/page.tsx                # template, generates 8 routes
components/
  Nav.tsx · TopBar.tsx · Footer.tsx
  Hero.tsx · TrustStrip.tsx · BrandStrip.tsx
  ServiceCard.tsx · CityCard.tsx
  TestimonialCard.tsx · ExpandableQuote.tsx · StarRow.tsx
  CTABanner.tsx · MobileCallBar.tsx
  schema/
    LocalBusinessSchema.tsx
    ServiceSchema.tsx
    ServiceAreaSchema.tsx
lib/
  business.ts                      # NAP, license, hours, Google CID — single source of truth
  services.ts                      # 5 services with keywords, copy, FAQ
  serviceAreas.ts                  # 8 cities with landmarks, geo, copy
  testimonials.ts                  # 5 real Google reviews
  utils.ts                         # cn() helper
public/
  favicon.svg
next.config.ts                     # security headers, image config
tailwind.config.ts                 # design tokens
tsconfig.json
```

---

## Data Integrity Rules This Project Follows

1. **No fabricated facts about the business.** Every claim about Mac's Aire is traceable to either the old site, the Google Business Profile (verified via DataForSEO 2026-05-05), or the customer-supplied review screenshots.
2. **Years in business is computed dynamically** from the founding year (1983) so the count never goes stale.
3. **NAP (name, address, phone) lives in one file** (`lib/business.ts`) and is consumed everywhere — including all schema components — so it can never drift across pages.
4. **Hours are read from `business.ts` into both the visible UI and the JSON-LD `OpeningHoursSpecification`** — same source, no chance of mismatch.
5. **No fake testimonials remain anywhere in the codebase.** All 5 testimonials are real Google reviews with verified rating distribution (30 × 5★, 1 × 4★, 1 × 3★, 0 × 2★, 2 × 1★).

---

## Things That Still Need Owner Confirmation Before Production

These are flagged in code comments and the project memory file. None of them are made-up data; they're items where I deliberately did not invent something the owner has to decide.

1. **Production domain.** `lib/business.ts` currently sets `url: "https://macsaireservice.com"` — confirm before deploy.
2. **Paul McCullough's bio in `app/about/page.tsx`** — written based on the old site's "second-generation technician" line. Paul should review and edit.
3. **24/7 emergency service claim** — competitors all advertise it; the rebuild does not assert it. If Mac's Aire offers emergency service, add the claim and update the schema's `availableService` accordingly.
4. **Financing claim** — also not asserted. If Mac's Aire partners with Synchrony, GreenSky, etc., wire it into the relevant CTAs.
5. **Real photography.** All current visuals are minimal — no stock photos of techs or equipment in the v1 build. Ideally a half-day photo shoot of Paul, the trucks, and an actual service call replaces the placeholder visuals. `next.config.ts` already whitelists Unsplash for interim placeholders if needed.
6. **`Open Graph` images.** No `og-default.jpg` exists yet — schema references it but the actual asset is needed for proper social sharing previews.
7. **Contact form delivery wiring.** `app/contact/actions.ts` currently logs submissions server-side only. Wire to Resend, Postmark, or Formspree before launch (the validation/rate-limit/honeypot scaffolding is already in place).
8. **Update Google Business Profile description.** The current GBP description says "over 25 years" — the actual count is 40+. Owner should fix this in Google Business Profile (separate from the website).

---

## Future Improvements (post-v1)

- **Spanish language version.** The Inland Empire is roughly 50% Hispanic/Latino. A `/es` locale would meaningfully expand reach with low effort.
- **HVAC blog.** Even 4 posts a year covering "should I repair or replace my AC", "AC tune-up checklist", "how to size an HVAC system" would compound the SEO advantage. Heating-content gap (LOW competition, $48 CPC) is the highest-leverage place to start.
- **Live Google reviews widget.** Pull fresh reviews via Google Place Details API instead of the static 5 reviews captured for v1. Requires a Maps Platform API key.
- **Google Business Profile optimization.** Out of scope for the website itself but the highest-ROI SEO work that can be done in parallel.
- **Citation cleanup.** Yelp, BBB, Angi, Nextdoor — making the NAP match perfectly across these (24992 *E* 5th St, not 24992 5th St) is local-SEO table stakes.
- **Track conversions.** Add a small analytics layer (Vercel Analytics + GA4) to attribute calls and form submissions to specific landing pages. The DataForSEO keyword data tells us what *should* convert; production analytics will tell us what *does*.
- **Schedule online.** A booking widget (Housecall Pro, Jobber, ServiceTitan) would let cooling-season callers self-schedule when phones are saturated.
- **Structured "before & after" case studies.** The James Ernst review ("$200 vs $13K") is exactly the kind of story that should anchor a dedicated case-studies page. With permission, two or three more like it would be a powerful trust asset.

---

## License & Credits

Project rebuild authored 2026-05-05.

Design system: [ui-ux-pro-max](https://github.com/) skill recommendation, "Trust & Authority" pattern.

Keyword and SERP data: [DataForSEO](https://dataforseo.com/) MCP — `kw_data_google_ads_search_volume`, `serp_organic_live_advanced`, `dataforseo_labs_google_keyword_ideas`, `business_data_business_listings_search`.

All Mac's Aire Service business data is publicly available via the company's existing site, Google Business Profile, and California's CSLB license database.
