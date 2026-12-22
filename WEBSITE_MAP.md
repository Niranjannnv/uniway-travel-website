# Uniway Travel Website Map & Complete URL Inventory

Brand Identity: **Uniway Travel** (`https://uniwaytravel.com/`)  
Theme & Motion: Deep Emerald Green (`#040A07` / `#0D5C3E`) & Metallic Gold (`#D4AF37` / `#E6C875`), **Lenis** smooth scroll, section scroll-reveal transitions (`IntersectionObserver`), live local Hero background video (`/videos/hero-uniway.mp4`), local Uniway Travel logo (`/images/uniway-logo.png`).  
Business Positioning: **B2C & B2B exclusively in Kerala; B2C across all other markets and international destinations.**  
Framework: Next.js App Router (trailing-slash canonical URLs), Tailwind CSS v4, Lenis Smooth Scroll, Cobe 3D Globe.

---

## Robots.txt & Sitemap Findings

### `/robots.txt` (HTTP 200)
- `Allow: /`
- `Disallow: /admin`
- `Disallow: /api/`
- `Sitemap: https://uniwaytravel.com/sitemap.xml`

### `/sitemap.xml` (HTTP 200)
Canonical public routes included in `sitemap.xml`:
1. `https://uniwaytravel.com/`
2. `https://uniwaytravel.com/about/`
3. `https://uniwaytravel.com/team/`
4. `https://uniwaytravel.com/contact/`
5. `https://uniwaytravel.com/careers/`
6. `https://uniwaytravel.com/blog/`
7. `https://uniwaytravel.com/destinations/`
8. `https://uniwaytravel.com/privacy/`
9. `https://uniwaytravel.com/terms/`

### Additional Public Route Outside `sitemap.xml`
10. `https://uniwaytravel.com/dubaidmc/` (HTTP 200 — specialized Dubai & UAE Holidays landing page)

---

## Complete Public Page & Route Inventory

| # | Page Name | Route / URL | Parent Page | Page Type | Sections Available on That Page | Navigation Path to Reach It | Status |
|---|---|---|---|---|---|---|---|
| 1 | **Home** | `/` | None (Root) | Editorial Landing & Brand Showcase | 1. Brand Loader (`#fullscreen-brand-loader`) with `/images/uniway-logo.png`<br>2. Fixed Emerald Glassmorphic Header<br>3. Full-viewport Live Video Hero (`/videos/hero-uniway.mp4` + B2C Holidays / Kerala B2B positioning)<br>4. Our Story (`Crafted With Purpose`)<br>5. Destinations Showcase (`Beyond Every Borders`: all 9 signature destinations)<br>6. Our Expertise (`#services` — 6-card grid: B2C Holidays + Kerala B2B Hub)<br>7. Our Journey (`#journey` — 2017–2026 compass timeline)<br>8. Global Partner Network (`Trusted by Industry Leaders` marquee)<br>9. Testimonials (`#testimonials`)<br>10. Why Uniway (`#why` — 6-card bento grid)<br>11. Bottom Contact CTA (`#contact`) & Interactive World-Map Footer | Header Logo (`#top`), Header Nav `HOME` | Recreated |
| 2 | **About Us** | `/about/` | `/` | Editorial Brand Story & History | 1. Editorial Hero<br>2. Interactive 6-Chapter Scrapbook (`Cochin · Kerala` through `2026`)<br>3. Animated Stats & Mission/Vision<br>4. CTA & Footer | Header `COMPANY ▼` -> `ABOUT US`, Footer `Company -> About Us` | Recreated |
| 3 | **Team** | `/team/` | `/` | Leadership & Regional Desks | 1. Hero (`The People Behind Every Journey`)<br>2. Founder Spotlight & 9-Member Leadership Grid<br>3. Regional Presence (`Kerala Hub — B2C & B2B TRAVEL DESK` + global B2C destination hubs)<br>4. Join CTA & Footer | Header `COMPANY ▼` -> `TEAM` | Recreated |
| 4 | **Destinations** | `/destinations/` | `/` | Filterable 9-Destination Catalog + Detail Views | 1. Hero (`Our Extraordinary Destinations`)<br>2. Region Filter Pills (`All`, `Middle East`, `Southeast Asia`, `Indian Ocean`, `South Asia`)<br>3. 9 Destination Cards Grid<br>4. Hash-routed Destination Detail View & Footer | Header `DESTINATIONS`, Hero CTA, Bottom CTA | Recreated |
| 4a | **Dubai & UAE** | `/destinations/#destination-dubai` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`MIDDLE EAST • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Dubai & UAE` or card click | Recreated |
| 4b | **Vietnam** | `/destinations/#destination-vietnam` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTHEAST ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Vietnam` or card click | Recreated |
| 4c | **Thailand** | `/destinations/#destination-thailand` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTHEAST ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Thailand` or card click | Recreated |
| 4d | **Maldives** | `/destinations/#destination-maldives` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`INDIAN OCEAN • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Maldives` or card click | Recreated |
| 4e | **Indonesia** | `/destinations/#destination-indonesia` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTHEAST ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Indonesia` or card click | Recreated |
| 4f | **Malaysia** | `/destinations/#destination-malaysia` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTHEAST ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Malaysia` or card click | Recreated |
| 4g | **Singapore** | `/destinations/#destination-singapore` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTHEAST ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Singapore` or card click | Recreated |
| 4h | **Nepal** | `/destinations/#destination-nepal` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTH ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Nepal` or card click | Recreated |
| 4i | **Sri Lanka** | `/destinations/#destination-sri-lanka` | `/destinations/` | In-Page Detail View (Hash) | Full-width hero image, editorial overview (`SOUTH ASIA • B2C Holidays & Kerala B2B`), 4 highlight cards, Inquiry CTA | Header/Footer `Sri Lanka` or card click | Recreated |
| 5 | **Contact** | `/contact/` | `/` | Contact Desks, Enquiry Form & FAQ | 1. Split Hero<br>2. 3 Desks (`Kerala Office (B2C & B2B Hub)`, `Dubai & UAE Desk (B2C Only)`, `Southeast Asia Desk (B2C Only)`)<br>3. Inquiry Form (`B2C Holiday Enquiry` / `Kerala B2B Partner Enquiry`)<br>4. 8-Item FAQ Accordion | Header `CONTACT`, Footer `Get in Touch`, Bottom CTA | Recreated |
| 6 | **Careers** | `/careers/` | `/` | Job Board & Application Modal | 1. Hero<br>2. Open Roles List<br>3. Interactive Application Modal (`Submit Your Application`) | Header `COMPANY ▼` -> `CAREERS`, Footer `Careers` | Recreated |
| 7 | **Blog (Journal)** | `/blog/` | `/` | Editorial Journal Carousel + In-Page Reader | 1. Hero<br>2. 31-Article Journal Carousel with Prev/Next Controls<br>3. Hash-routed Article Reader (`#blog-post-<id>`) | Header `COMPANY ▼` -> `BLOG` | Recreated |
| 8 | **Privacy Policy** | `/privacy/` | `/` | Tabbed Legal Document | `DATA PROTECTION & SECURITY` header + Sticky 8-Tab Sidebar | Footer Legal Bar -> `Privacy Policy` | Recreated |
| 9 | **Terms of Service** | `/terms/` | `/` | Tabbed Legal Document | `AGREEMENT OF SERVICE` header + Sticky 8-Tab Sidebar | Footer Legal Bar -> `Terms of Service` | Recreated |
| 10 | **Dubai & UAE Holidays** | `/dubaidmc/` | `/` | Dedicated UAE B2C & Kerala B2B Landing Page | 1. Custom Emerald/Gold UAE Header (`Services`, `Why Uniway`, `FAQ`, `Get UAE Quote`)<br>2. Hero + Floating Quote Form (`#uae-enquiry-card`)<br>3. UAE Services Grid (`#services`)<br>4. Why Uniway UAE (`#why-uniway`)<br>5. Every Traveller Segments & Process Steps<br>6. 8-Item UAE FAQ Accordion (`#faq`) | Direct URL `/dubaidmc/` or Destination link | Recreated |

---

## Anchor, 404 & Crawler Rules

- **Homepage Section Anchors:** `/#top`, `/#services`, `/#journey`, `/#testimonials`, `/#why`, `/#contact`.
- **404 Page (`/*` unmatched routes):** Renders custom Emerald/Gold Uniway Travel 404 page.
- **Disallowed Routes (`robots.txt`):** `/admin`, `/api/`.
