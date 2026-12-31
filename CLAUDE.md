# Pyrux Portfolio
Landing+portfolio of Pyrux (2-person studio: Gino+Juan): projects, clients, tech, creator profiles, pricing. UI es+en (next-intl).
Prod https://www.pyrux.com.ar · repo github.com/Pyrux-Labs/pyrux_portfolio · visits: Vercel Web Analytics (script in app/layout.tsx, no cookies)

## Cmds
`npm run dev` (Turbopack) · `npm run build` → out/ (static export; main validation) · `npm run lint` · pages: `npx playwright test` after a build, `SITE=https://…` runs it on a deployed site

## Stack
Next.js 16 App Router `output:'export'` · React 19 + React Compiler · TS5 strict · Tailwind v4 · Framer Motion · next-intl (`es` default, `en`) · Lucide + React Icons · Sonner · Manrope · Vercel static · Cloudinary (`dj95v7mro`) via `lib/cloudinary.ts`

## Rules
- TS strict: never `any`/`as any`/`@ts-ignore`
- Tailwind only, never inline CSS
- Animations = Framer Motion, never `useEffect`; reuse variants from `lib/animations.ts` (local variants only for unique logic: scale, custom prop, easing); no duplicates
- Data only from `data/`: no fetch, no backend
- Mobile first
- `"use client"` only for state/effects/Framer Motion/event handlers
- No libs outside stack
- No hardcoded UI strings → `messages/` + `useTranslations`
- Pages = Server Components (metadata + composition); no `*PageClient.tsx`; interactive logic in descriptively named Client Components
- Images: `data/` stores Cloudinary public IDs or `/projects/x.webp` (public/, needs its `x-sm.webp`, 720 px wide); render via `cdnThumb`/`cdnFull`
- WhatsApp number lives only in `data/contacts.ts` (`whatsappUrl()`). Prices are fixed monthly fees, no upfront payment, no discounts
- A profile id is its public URL (`/es/gino-giorgi`): changing it needs a redirect in `vercel.json`, old links are in CVs and LinkedIn
- Colors via Tailwind tokens/`var()` from `app/globals.css`, not raw hex

## Deploy
Vercel static export, images `unoptimized: true`; `vercel.json` redirects `/` by browser language (none → `/es`) and the old `/creator/*` profiles; build → `out/`

## Read on demand (docs/claude/)
| file | when |
|---|---|
| structure.md | finding files: folder tree + per-file roles |
| architecture.md | landing composition, project filtering, i18n, images, themed logos |
| design-system.md | animation variants, CSS vars, Tailwind tokens, plan colors |
| contact.md | contact channels (LinkedIn, email, WhatsApp, IG) |
