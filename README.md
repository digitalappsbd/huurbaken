<p align="center">
  <img src="public/brand/logo.svg" alt="Huurbaken" height="72">
</p>

<p align="center"><b>Verkoop uw verhuurde woning, mét huurders.</b><br>
Bilingual (NL/EN) lead-generation website for Huurbaken, a fictional company that buys rented homes and buildings directly from their owners.</p>

<p align="center">
  <b>Live:</b> <a href="https://huurbaken-nl.vercel.app">huurbaken-nl.vercel.app</a>
</p>

![Huurbaken social preview](public/og.jpg)

---

## The goal, and how the site serves it

> **Primary goal:** property owners leave their details so Huurbaken can contact them.

Everything is built around that one conversion:

| Decision | Why |
|---|---|
| **The form starts in the hero** (postcode, house number, property type) | Typing three easy answers commits the visitor. The answers carry over to the full form, so nobody types anything twice. |
| **A 4-step form instead of one long form** (Property → Rental → Situation → Contact) | Easy questions first, personal details last. A progress bar, validation per step and a Back button keep drop-off low. |
| **Answers kept in `sessionStorage`** | Going back, switching language or refreshing the page never loses what the visitor typed. |
| **A sticky CTA on mobile, and a CTA in every section** | The primary action is always one tap away. The sticky bar hides itself on the form and thank-you pages. |
| **The USP answers the owner's real fear:** *"my tenants have to leave"* | Positioning: buying **with tenants in place**, an offer within 48 hours, € 0 fees. The comparison table shows Huurbaken next to a traditional sale. |
| **Trust signals** | Process timeline, comparison table, testimonials, FAQ (with `FAQPage` schema), Impressum and real legal pages. |
| **The thank-you page sets expectations** | A personal reference number, what happens next, and a confirmation email. |

## Brand identity

### Logo

| Full logo | Light version | Mark | Favicon |
|---|---|---|---|
| <img src="public/brand/logo.svg" height="40"> | <img src="public/brand/logo-white.svg" height="40" style="background:#0E2A3B;padding:6px"> | <img src="public/brand/logo-mark.svg" height="48"> | <img src="public/brand/favicon.svg" height="48"> |

**Concept:** *huur* (rent) + *baken* (beacon). A house whose roof carries a beacon light: a fixed point that shows owners the way when they want to sell. The wordmark is set in Fraunces 600 and **converted to outlines**, so the SVGs render the same everywhere without the font.

**Files** (all in [`public/brand`](public/brand)):
- `logo.svg`: full logo, for light backgrounds
- `logo-white.svg`: full logo, for dark backgrounds
- `logo-mark.svg`: the mark on its own
- `favicon.svg`, plus [`/favicon.ico`](public/favicon.ico) (16/32/48), [`/apple-touch-icon.png`](public/apple-touch-icon.png) (180), `icon-192.png`, `icon-512.png`

### Colours

| Token | Hex | Use |
|---|---|---|
| **Harbour Ink** | `#0E2A3B` | Primary: text, header, dark sections. Deep and trustworthy, like a canal at night. |
| **Beacon Amber** | `#F2A23A` | Accent: CTAs and the beacon light. Warm and visible, it signals action. |
| **Canal Green** | `#3F6F64` | Secondary: checkmarks, success states, highlights |
| **Linen** | `#F6F2EA` | Page background: warm, calm, premium |
| **Sand** | `#ECE4D6` | Alternate section background |
| **Slate** | `#5A6672` | Body copy and muted text |
| **Line** | `#DDD5C6` | Borders and dividers |

Contrast is checked: ink on linen is 13.3:1, ink on amber (the CTA) is 7.1:1 and slate on linen is 5.3:1, so everything passes **WCAG AA**.

### Typography

- **Headings:** [Fraunces](https://fonts.google.com/specimen/Fraunces), a soft serif. It feels established and human: a property sale is a big, personal decision.
- **Body and UI:** [Manrope](https://fonts.google.com/specimen/Manrope), a clean geometric sans that reads well at small sizes and in forms.

Both are self-hosted through `next/font`, so no request goes to Google at runtime.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router, React 19, TypeScript). All pages are statically generated (SSG). |
| i18n | **next-intl** with **localized slugs** (`/nl/hoe-het-werkt` ↔ `/en/how-it-works`), `hreflang` alternates and Accept-Language detection |
| Styling | **Tailwind CSS v4** with design tokens in [`globals.css`](src/app/globals.css) |
| Forms | A custom multi-step form with **Zod** schemas shared by client and server ([`lead-schema.ts`](src/lib/lead-schema.ts)) |
| Leads | **Supabase** (Postgres, RLS on) and **Resend** (team notification and owner confirmation, in the owner's language). Both are switched on by environment variables. |
| Spam | Honeypot field, a 2.5 s time trap and a per-IP rate limit. No CAPTCHA friction for real owners. |
| Motion | Framer Motion for subtle reveal animations. `prefers-reduced-motion` is respected. |
| Analytics | Vercel Analytics: cookieless, so **no cookie banner is needed**. Funnel events: `lead_step`, `lead_submitted`. |
| Testing | **Playwright** end-to-end tests on desktop and mobile |
| Hosting | **Vercel** (HTTPS, edge CDN) |

### Pages (NL / EN)

`/` · `hoe-het-werkt` / `how-it-works` · `voor-eigenaren` / `for-owners` · `bod-aanvragen` / `get-an-offer` · `over-ons` / `about` · `veelgestelde-vragen` / `faq` · `contact` · `bedankt` / `thank-you` · `privacy` · `cookies` · `voorwaarden` / `terms` · `impressum` / `imprint` · a branded 404

### Quality checklist

- ✅ Lighthouse (production build, mobile): **Performance 92 · Accessibility 100 · Best Practices 96 · SEO 92**. Desktop: **100 · 100 · 96 · 92**. On localhost, Best Practices and SEO lose points only because Vercel Analytics doesn't run locally and the canonical URL points to the production domain.
- ✅ Responsive from 320 px to wide desktop, with no horizontal scroll (covered by a test)
- ✅ Accessibility: skip link, semantic landmarks, labelled fields, `aria-invalid` and `aria-describedby` on errors, focus moved to the step heading and to the first invalid field, a native `<details>` FAQ, visible focus rings
- ✅ SEO: per-page localized metadata, canonical and `hreflang` (including `x-default`), `sitemap.xml` with alternates, `robots.txt`, Open Graph image, `RealEstateAgent` and `FAQPage` JSON-LD
- ✅ Security headers (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`). Validation happens on the server, not only in the browser.
- ✅ GDPR: explicit consent checkbox, privacy and cookie pages, data minimisation, no tracking cookies

## Notes on the brief

- The brief describes Huurbaken as a **German company**, but asks for **Dutch + English**. I followed the brief: NL is the default language (the name itself is Dutch) and EN is the second. Because it's a German company, the site also has an **Impressum** (§ 5 DDG), with a head office in Düsseldorf and a Dutch office in Utrecht. Adding German only takes a `messages/de.json` file and `"de"` in [`routing.ts`](src/i18n/routing.ts).
- **All company data is test data:** addresses use placeholders (Musterstraße, Voorbeeldgracht), the phone number is `000…`, the email uses the reserved `.example` domain, and the KvK/HRB numbers are zeros. Testimonials and team members are fictional and **labelled as such on the page**.
- No existing website, name, logo or copy was used. All copy was written for this project.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional, the site works without it
npm run dev                  # http://localhost:3000
```

Without environment variables, form submissions are validated and logged on the server, and the visitor still sees the thank-you page. To store and email leads:

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql)
2. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
3. Set `RESEND_API_KEY`, `LEADS_NOTIFY_EMAIL` and, optionally, `LEADS_FROM_EMAIL` (a verified domain)

### Tests

```bash
npm run test:e2e   # builds, starts the production server and runs Playwright with local Chrome
E2E_BASE_URL=https://huurbaken-nl.vercel.app npm run test:e2e   # same suite against the live site
```

The tests cover: default and detected locale redirects, the language switch keeping the same page (localized slugs), the full lead flow (hero form → 4 steps → validation → consent → thank-you page with a reference number), the branded 404, and no horizontal overflow on mobile.

## Project structure

```
messages/            nl.json, en.json: all copy, same keys in both (checked)
public/brand/        logo + favicon deliverables
src/app/[locale]/    pages (internal English paths, localized slugs in routing.ts)
src/app/api/         /api/leads, /api/contact
src/components/      brand/, layout/, home/, forms/, ui/
src/i18n/            next-intl routing, navigation, request config
src/lib/             lead schema (shared client/server), persistence + email, spam guards, SEO helpers
supabase/schema.sql  leads table with RLS
e2e/                 Playwright tests
```

## How I used AI

This project was built in one session with **Claude Code** as a pair-programming agent. I set the direction and reviewed every decision. The agent did the heavy lifting.

1. **Strategy first:** before writing code I produced a written plan: positioning (selling *with tenants in place*), sitemap, conversion flow, brand direction and a time budget.
2. **Brand:** the logo mark was designed as SVG geometry. The wordmark was converted from the Fraunces font to vector outlines with `opentype.js`. Favicons, PNG icons and the OG image were rendered from the SVGs in headless Chrome.
3. **Copy:** the Dutch copy was written first (Dutch is the primary market), then translated to English. A script checks that both locales have identical keys.
4. **Verification, not trust:** every feature was checked in a real browser (desktop and mobile), the lead flow was clicked through by hand and then automated with Playwright, and Lighthouse findings (contrast, accessible names, font weight) were fixed and measured again.

The result: a production-quality, bilingual site with a working lead pipeline, built in a fraction of the 24-hour window.

## Image credits

Photos from [Unsplash](https://unsplash.com) (Unsplash License), stored in `public/images`.

---

<sub>Huurbaken is a fictional company created for the Marstark 24-hour build challenge.</sub>
