# Uniway Travel Website & CMS

Official web platform for **Uniway Travel** (Kerala Head Office — custom B2C holiday packages across all India tourist destinations and 9 international destinations, plus Kerala B2B partner support).

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 & custom CSS design system (`General Sans`, `Canela`, `Alex Brush`, `Allura`, `JetBrains Mono`)
- **Smooth Scrolling:** Lenis
- **Icons:** Lucide React
- **Persistence & Auth:** File-backed JSON CMS (`src/data/uniwaytravel-data.json`), image uploads (`public/images/uploads/`), and salted `scrypt` + HMAC-SHA256 `HttpOnly` session cookies (`.env.local`)

---

## Key Features

- **Dynamic Website Routes:** Home (`/`), About with scroll-driven Passport History Book (`/about/`), Destinations & Sample Tour Packages (`/destinations/`), dedicated package itinerary pages (`/packages/[id]/`), Dubai & UAE Showcase (`/dubaidmc/`), Contact (`/contact/`), Privacy (`/privacy/`), and Terms (`/terms/`).
- **Protected Admin CMS (`/admin/`):**
  - Edit global brand info, Kerala office contact details, social links, maintenance mode, and announcement banner
  - Edit Home, About, Contact, and FAQ copy dynamically
  - Create, edit, reorder, hide, and publish destinations & custom tour packages
  - Manage customer enquiries (`contact` and `dubaidmc` forms) with status tracking, internal notes, WhatsApp reply links, and CSV export
  - Upload JPG/PNG/WEBP images with server-side magic-byte validation (`<= 8 MB`)
  - Manage SEO metadata & export/restore full JSON snapshots
  - Rotate admin username/password with automatic session invalidation and IP brute-force protection (`5` failed attempts → `15` minute lockout)

---

## Hosting Requirements

This application uses Next.js SSR, API routes (`/api/*`), and server-side disk persistence (`src/data/` and `public/images/uploads/`). Deploy on a **Node.js `v20+` LTS** server or VPS with:

- Persistent writable filesystem storage
- HTTPS reverse proxy (Nginx / Cloudflare) for secure `HttpOnly` cookies in production

---

## Local Development & Production Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Initialize Admin Credentials

Generate `.env.local` with a random salted `scrypt` password hash and session secret:

```bash
npm run admin:set-password -- --generate
```

Or specify your own username and password (minimum 10 characters):

```bash
npm run admin:set-password -- uniway-admin "YourStrongPassword123!"
```

### 3. Run in Development

```bash
npm run dev
```

Open `http://localhost:3000` (and `http://localhost:3000/admin/` for the CMS).

### 4. Build & Run in Production

```bash
npm run build
npm start
```

Health check endpoint: `GET /api/health/`

---

## Project Structure

```text
├── scripts/
│   └── set-admin-password.mjs     # Generates salted scrypt hash & secret in .env.local
├── public/
│   ├── images/                    # Destination photos, heroes & admin uploads
│   ├── partners/                  # Partner logo marquee assets
│   └── videos/                    # Desktop & mobile hero video reels
├── src/
│   ├── app/
│   │   ├── admin/                 # Password-protected CMS console (noindex)
│   │   ├── api/                   # Public enquiry, health & authenticated admin APIs
│   │   ├── about/                 # About page & scroll-driven story book
│   │   ├── contact/               # Contact details, enquiry form & FAQs
│   │   ├── destinations/          # Region filters, destinations & package cards
│   │   ├── dubaidmc/              # Dubai & UAE dedicated showcase
│   │   ├── packages/[id]/         # Dynamic sample itinerary detail pages
│   │   ├── layout.tsx             # Root layout loading live CMS data
│   │   └── page.tsx               # Home page
│   ├── components/                # SiteShell, Context provider, Home & Admin UI
│   ├── data/                      # uniwaytravel-data.json (+ gitignored enquiries.json)
│   ├── lib/                       # admin-auth.ts, cms.ts, site-schema.ts
│   └── middleware.ts              # Strict noindex / no-store headers for /admin routes
├── .env.example                   # Required server environment variable keys
└── next.config.ts                 # Security headers & Next.js configuration
```

---

## Security Notes

- **Never commit `.env.local`** or `src/data/enquiries.json` (both are excluded in `.gitignore`).
- Plaintext passwords are never stored in code, database files, or client bundles.
- `/admin/` and `/api/admin/` enforce `X-Robots-Tag: noindex, nofollow, noarchive` and `Cache-Control: no-store`.
