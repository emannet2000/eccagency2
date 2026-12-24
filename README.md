# ECC Consulting Agency — Next.js Website

A complete TypeScript + React + Next.js (App Router) implementation of the ECC Consulting Agency website. Every public page, application form, application tracker and team dashboard is rendered by React/Next.js; there are no static HTML mirrors.

## Tech stack

- **Next.js 16** (App Router, server components, route handlers)
- **React 19** + **TypeScript** (strict mode)
- **SQLite** via `better-sqlite3` for applications, inquiries, testimonials, subscribers and seeded public content
- **Tailwind-free custom CSS** design system with the ECC/Poppins theme and local fonts
- **lucide-react** icons

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

```bash
npm run build   # production build
npm run start   # serve production build
npm run typecheck
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Home |
| `/about` | About ECC |
| `/ceo` | Message from the CEO |
| `/leadership`, `/global-team`, `/canada-team`, `/team` | Team pages |
| `/programs` | Searchable program catalogue (`?category=…&q=…`) |
| `/international`, `/domestic` | Destination/school explorer |
| `/partners` | Service partners |
| `/activities` | Community and team activities |
| `/testimonials` | Approved testimonials + review submission |
| `/contact` | Contact details, inquiry form and FAQ |
| `/apply`, `/apply/international`, `/apply/local` | Application landing and multi-step forms |
| `/track` | Application status tracker (`?reference=…&email=…`) |
| `/admin` | Team dashboard (passcode-protected) |

Legacy WordPress-era URLs (`/about-us`, `/the-ceo`, `/services`, `/contact-us`, `/international-form`, etc.) are permanently redirected to their new routes via `next.config.ts`.

## API routes

- `POST /api/applications`, `GET /api/applications/track`
- `POST /api/contact`
- `POST /api/testimonials`
- `POST /api/subscribe`
- `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/overview`
- `PATCH` / `DELETE` `/api/admin/applications`, `/api/admin/inquiries`, `/api/admin/testimonials`, `/api/admin/subscribers`

Admin endpoints are protected by an HMAC-signed, HTTP-only session cookie.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `DATABASE_PATH` | `data/ecc.db` | SQLite database file (created and seeded automatically) |
| `ADMIN_PASSCODE` | `ecc2026` (demo) | Team dashboard passcode |
| `ADMIN_SECRET` | development secret | HMAC secret for admin session cookies |
| `ALLOW_INSECURE_COOKIES` | unset | Set to `1` to allow non-secure cookies in production over HTTP |

Set `ADMIN_PASSCODE` and `ADMIN_SECRET` before deploying. When `ADMIN_PASSCODE` is set, the demo passcode hint is hidden.

## Database

The SQLite database is created on first use, seeded with programs, destinations, team members, partners, testimonials and demo records, and stored at `data/ecc.db` (or `DATABASE_PATH`).

## Assets

All brand images, school logos, team photos, event photos and Poppins font files are served locally from `public/media` and `public/fonts`. No external network connection is required.
# eccagency2
