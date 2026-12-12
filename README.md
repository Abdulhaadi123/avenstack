# AvenstackTech website

The marketing and lead-generation site for AvenstackTech, a software engineering and AI solutions company.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 (preflight only; the styling is hand-written CSS in
`app/styles/`). No database. The contact form delivers through SendGrid and/or a webhook that you configure.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # checks the configuration, then builds
npm run start        # serves the production build
```

| Check | Command |
| --- | --- |
| Types | `npm run typecheck` |
| Lint | `npm run lint` |
| Smoke test of a running site | `npm run smoke -- http://localhost:3000` (every URL in the sitemap, metadata, links, images, 404, robots) |

`npm run build` prints a short configuration report (what is missing and what it affects). `STRICT_CONFIG=1 npm run build`
makes missing essentials fail the build, which is useful in CI.

## Configuration

Copy `.env.example` to `.env.local` and fill it in. Anything left unset is simply not shown: the site never invents contact
details.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The public address (`https://example.com`). Used for canonical URLs, the sitemap, social previews and structured data. **Set this before launch.** |
| `SENDGRID_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Deliver each inquiry by email through SendGrid. The from-address must be a verified sender. |
| `CONTACT_FROM_NAME`, `CONTACT_REPLY_EMAIL`, `CONTACT_SEND_CONFIRMATION`, `SENDGRID_API_BASE` | Optional: sender name, reply-to, a confirmation email to the visitor, and the EU API base. |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | Also (or instead) post each inquiry as JSON to a CRM, Zapier, Slack or your own endpoint. The secret is sent as a bearer token. |
| `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_COMPANY_LOCATION` | Public contact details, shown in the footer, on the contact page and in structured data. |
| `NEXT_PUBLIC_BOOKING_URL` | A scheduling link (Calendly, Cal.com). When set, "Book a Discovery Call" opens it; otherwise it opens the form in discovery-call mode. |
| `NEXT_PUBLIC_FOUNDED_YEAR`, `NEXT_PUBLIC_TEAM_SIZE`, `NEXT_PUBLIC_PROJECTS_DELIVERED`, `NEXT_PUBLIC_COUNTRIES_SERVED` | Company figures for the home and About pages. Each appears only when set (a year must be four digits; the others are short text such as `25+`). Fill in only what you can confirm. |
| `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_X_URL` | Social profiles. |
| `NEXT_PUBLIC_LEGAL_NAME`, `NEXT_PUBLIC_GOVERNING_LAW` | Used by the Privacy Policy and Terms. |
| `TRUSTED_IP_HEADER` | The header your host sets with the visitor's address (for example `cf-connecting-ip`), used by the form's rate limit. |

If no delivery channel is configured, the form says plainly that it is not connected (HTTP 503). It never pretends a message
was sent.

### The form, in detail

`POST /api/inquiry` is protected by a same-origin check, a 40 KB limit, a per-address rate limit (6 per 10 minutes, in memory:
on serverless hosts use the host's own rate limiting for a hard limit), a honeypot field, a minimum time-to-fill, strict
validation and HTML escaping of everything that goes into an email.

## Content

| What | Where |
| --- | --- |
| Company name, positioning, contact details, social links | `lib/company.ts` (reads the environment) |
| The nine services: problems, approach, deliverables, use cases, FAQs | `lib/services.ts` |
| Navigation and the standard calls to action | `lib/nav.ts` |
| Principles, industries, process stages, technology, home page FAQ | `lib/content.ts` |
| Featured projects, the project library and the published apps | `lib/work.ts` |
| Who we help (the audience strip in the home page's clients section) | `audiences` in `lib/content.ts` |
| Delivery roles, governance, engagement models, engineering standards, global delivery, the trust bar | `deliveryRoles`, `governance`, `engagementModels`, `standards`, `globalPractices`, `marketNotes`, `trustPoints` in `lib/content.ts` |
| Team members, named clients, client quotes, markets, company figures | `team`, `clients`, `testimonials`, `markets`, `facts` in `lib/company.ts`. The team, the "Trusted by" strip and the quotes are empty on purpose and stay hidden until real, approved entries are added. |
| Page-level metadata, structured data | `lib/seo.ts` |
| Inquiry fields and options | `lib/inquiry.ts` |

### Adding or changing work

Everything on the Work page, the home page's three selected projects and the mobile-apps carousel on the Mobile Application Development service page comes from `lib/work.ts` (the first three entries of `caseStudies` appear on the home page). Add an object to `caseStudies`, `library` or `apps` and place the
screenshot in `public/work/`, `public/library/` or `public/projects/`. Show only what you can stand behind: describe what was
built, and add results only when the client has confirmed them. Projects that carry no public link belong in `library`.

## The 3D device scene

The home page's "Delivered products" section shows a laptop, a tablet and a phone on a glossy floor, with real project screenshots on the screens.
It is plain WebGL 2 (no three.js) in `scene3d/device-scene.ts`, wrapped by `components/DeviceShowcase.tsx`.

- The screens are listed in `showcase` in `lib/work.ts`.
- `public/devices-poster.webp` is a render of the same scene. Every visitor sees it first (nothing to wait for, no layout
  shift); it is also the whole picture for visitors who do not get the live scene.
- The live scene is loaded only when its section is about to be seen, and only where it suits the visitor: not under
  `prefers-reduced-motion`, Save-Data or a slow connection, and not on weak devices or without WebGL 2. It draws only while on
  screen and pauses in a background tab.
- After changing the screenshots or the scene, regenerate the poster. It needs a dev server and Playwright (not a dependency
  of the site): `npm run dev`, then `node scripts/render-posters.mjs http://localhost:3000`. The dev-only page it uses
  (`/scene-lab`) returns 404 in production.

## Brand assets

The logo is the company's initials, one letter holding the other: a navy "A" with a steel-blue "S" across it and a thin clear
gap where they cross. It has no background. The wordmark is Geist (SemiBold "Avenstack", Regular "Tech").
**`public/brand/avenstack-brand-guidelines.pdf` is the two-page brand sheet** (versions, clear space, colour, type, misuse).
The files in `public/brand/`:

| File | Use |
| --- | --- |
| `avenstack-logo.svg` / `.png` | Full colour, on white or light backgrounds |
| `avenstack-logo-reversed.svg` / `.png` | White A and sky S with a light wordmark, on dark backgrounds |
| `avenstack-logo-black.svg` / `.png`, `avenstack-logo-white.svg` / `.png` | One colour: print, stamps, embossing, watermarks |
| `avenstack-logo-stacked.svg` / `.png`, `avenstack-logo-stacked-reversed.svg` / `.png` | Mark above the wordmark: for tall or square spaces |
| `avenstack-mark.svg`, `avenstack-mark-reversed.svg`, `avenstack-mark-1024.png`, `avenstack-mark-reversed-1024.png` | The "AS" mark on its own |
| `avenstack-avatar.svg`, `avenstack-avatar-1024.png` | The mark on a navy square, for social profiles (they crop it themselves) |
| `avenstack-mark.png` | 512 px navy square, used in structured data |

The favicon (`app/icon.svg`) and the iOS icon (`app/apple-icon.png`) are generated too; they use the navy square so the mark
stays visible on any tab. Colours: navy `#10294d` (the A, buttons), steel `#5f87bd` (the S), ink `#0b1f3d` (dark bands), sky
`#9db8de` (the S and accents on dark), text `#0d1a33`, slate `#5a6882`, paper `#f3f6fa`. Keep clear space on every side of at
least half the height of the mark; do not stretch, rotate, recolour or add effects to it; and do not set the full logo below
24 px high (about 137 px wide) or the mark alone below 18 px.

To change the logo, edit the geometry in `scripts/build-brand.py`, then run

```bash
python3 scripts/build-brand.py && node scripts/render-brand.mjs && node scripts/render-brand-guide.mjs
```

(needs `pip install fonttools uharfbuzz shapely`, and Playwright for the PNGs and the PDF). The script also writes
`lib/brand-mark.ts`, which the header/footer logo (`components/Logo.tsx`) and the share images (`lib/og.tsx`) import, so
there is nothing to copy by hand. The wordmark in the site header and footer is live text, so it follows the site font.

## Accessibility and performance notes

- Semantic landmarks, one `<h1>` per page, skip link, visible focus, keyboard-operable menus, carousels and dialog; the
  project dialog is a native `<dialog>`. axe-core (WCAG 2.0/2.1 A and AA) reports no violations on any page.
- Motion respects `prefers-reduced-motion`; the 3D scene is replaced by its poster.
- Images use `next/image` (responsive sizes, modern formats); the 3D scene's poster is lazy-loaded; fonts are self-hosted.
- Security headers are set in `next.config.ts`; `/api` responses are `no-store` and `noindex`.

## Before launch

1. Set `NEXT_PUBLIC_SITE_URL` and the delivery channel for the form, and send a real test inquiry.
2. Add the contact email, phone and location, a booking link and the social profiles.
3. Confirm that every project on the Work page may be shown under the AvenstackTech name (client permission, NDAs, who
   delivered it), and remove any that may not.
4. Have the Privacy Policy and Terms reviewed for your jurisdiction, and set `NEXT_PUBLIC_LEGAL_NAME` and
   `NEXT_PUBLIC_GOVERNING_LAW`.
5. Read the services, "Why AvenstackTech", technology and FAQ copy and correct anything that does not match how you work.
   Nothing on the site states results, client counts, certifications or awards, and nothing should until it is true and verified.
6. Add founder or team details if you want an About-page profile: fill in `founder` in `lib/company.ts` (the block is hidden until you do).
