# VisaPrepper marketing site

The public marketing website for VisaPrepper — an AI visa mock-interview
platform. Next.js (App Router), deployed on Vercel.

## Stack

- Next.js 16 (App Router), TypeScript
- Tailwind CSS v4 (CSS-first `@theme` tokens in `app/globals.css`)
- `motion` for subtle scroll entrances and 3D card movement, simplified on small screens and for reduced-motion preferences
- Blog: plain `.mdx` files + `gray-matter` + `next-mdx-remote/rsc`
- Deploy: Vercel, connected to this GitHub repo — every push to `main` deploys automatically

## Local development

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
```

## Project structure

```
app/                    routes (App Router)
components/             UI components (layout/, hero/, marketing/, blog/, faq/, ui/)
content/blog/*.mdx      the preparation articles — add new posts here
content/visa-types/*.ts structured content for each visa-type landing page
lib/config/site.ts      SINGLE SOURCE for the app URL, contact email, nav links, visa types, locales
lib/config/offering.ts  package pricing, destination availability, and social profiles
lib/content/            content loaders (posts.ts, visa-types.ts)
lib/seo/                metadata + JSON-LD helpers
docs/i18n-architecture.md   how to add real Urdu/Hindi/Bengali locales later (not built yet — see file)
```

## Things you'll want to change before/at launch

The Android section says “Available on Google Play” per the owner's launch
status. Its store logo is informational until the owner supplies the actual
listing URL; no placeholder download link is used.

Brand assets in `public/images/brand/`: `visaprepper.jpg` is the owner-supplied
logo, used unchanged (with CSS framing for the small header mark).
`google-play.png` is the official lockup downloaded from Google's
[Partner Marketing Hub](https://partnermarketinghub.withgoogle.com/brands/google-play/google-play/lockups-icons-badges/?folder=86718).
The favicon uses the supplied logo. The previous favicon remains in Git history.

All in **`lib/config/site.ts`**:

- `EXTERNAL_APP_URL` / `EXTERNAL_LOGIN_URL` — currently `https://app.visaprepper.com`.
  Every "Start Practicing" / "Log In" button reads from here, so changing it
  in this one file updates the whole site.
- `CONTACT_EMAIL` — currently `hello@visaprepper.com`. Shown on `/contact`
  and in the footer. Make sure this inbox actually exists / forwards
  somewhere before launch.

**Legal pages**: `/privacy` and `/terms` are solid drafts covering the
standard sections, but were written by an AI, not a lawyer. Given the site
handles interview recordings and applicants across multiple countries,
have them reviewed by counsel before treating them as final — especially
the "governing law" gap (none was specified, since none was provided) and
any country-specific data protection requirements (e.g. India's DPDP Act)
that may apply to your actual user base.

## Adding a new blog post

Add a `.mdx` file to `content/blog/`. Frontmatter is validated at build time
(`lib/content/posts.ts`) — a missing required field fails the build loudly
instead of shipping a broken page. Required fields: `title`, `slug`,
`description`, `publishDate`, `author`, `primaryKeyword`. Optional:
`updatedDate`, `authorRole`, `tags` (drives "related posts"), `faq` (renders
an FAQ section + FAQPage schema), `draft: true` (excludes it from the site).

Drop a `<Disclaimer>...</Disclaimer>` anywhere in the MDX body for the
callout box style used across the launch articles.

## Adding/editing a visa type page

Each of the 6 visa-type landing pages (`/visa-types/[slug]`) is driven by a
typed content object in `content/visa-types/*.ts` (see `types.ts` for the
shape). Add a new file + register it in `lib/content/visa-types.ts`'s
`ALL_VISA_TYPES` array to add a new visa type.

## Commercial release

Use the existing `visa-prepperation` Vercel project and its existing domain.
Copy the commercial `MARKETING_*` boolean values from `.env.example` into the
Production environment before creating the deployment. Keep the existing
server-only Gmail sender and app password for the partner form. Normal website
buttons send customers to app signup with destination, route, intent and package
suggestions. Application eligibility, credits, promotion and checkout are owned by
the app. Keep the legacy direct checkout readiness switch disabled.

The seven-day WELCOME25 website spotlight ends on December 10, 2026, at
11:59:59 PM Pakistan time. Set `MARKETING_WELCOME25_SPOTLIGHT_UNTIL` in Vercel
Production and redeploy to extend the countdown. Use a timestamp with a timezone
offset, such as `2026-12-17T23:59:59+05:00`. The app discount still follows its
December 31 expiry, and the website timer cannot run beyond that deadline.

For local production-equivalent verification, export the same marketing booleans
and keep `MARKETING_LOCAL_REVIEW=false`. Run:

```sh
npm ci
npm run lint
npm test
npm run build -- --webpack
npm start -- --hostname 127.0.0.1 --port 3022
```

In another terminal:

```sh
npm run test:site -- http://127.0.0.1:3022 --commercial
```

The commercial check verifies 57 existing canonical URLs, eight Spanish pages
and the two international review pages. It reads pages and links without
submitting forms or creating checkout sessions. Before publishing, verify that the
deployed application advertises the agreed offering and test the authenticated
journeys with an approved test account, especially the free interview preview and
destination eligibility for Spain, the Netherlands and Switzerland.
