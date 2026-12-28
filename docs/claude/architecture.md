# Architecture
## Landing `app/[locale]/page.tsx`
`<main>`: Hero · HeroButtons (CTAs WhatsApp|Precios) · FeaturedWork (Pyrux projects + clients carousels) · Services · Team · ContactUs · StatsBar (metrics: projects, clients, years) · TechStack. StarBackground+Footer come from `[locale]/layout.tsx`, not per page.
## Project filtering
`creatorId:"pyrux"` → studio projects (landing + /projects); a creator id → personal, only on that profile (never mix both). Order of `projectsBase` = order shown. `ItemGallery` gets `creatorId` and filters.
## i18n
`vercel.json` sends `/` to /es or /en by browser language (none → /es). Server: `getTranslations`; client: `useTranslations` + `useLocale()`. Bilingual data: `Record<Locale,T[]>` in `data/`.
## Images
Cloudinary (`dj95v7mro`; `data/` holds public IDs, no URL) or public/ (`/projects/x.webp`). `cdnThumb(id)` → `q_40,w_600,f_webp` (cards, thumbs); `cdnFull(id)` → `q_auto,f_auto` (modals, lightboxes, profile photos). Paths starting `/`: `cdnFull` leaves them, `cdnThumb` → `x-sm.webp`. `cdnShare(id)` → 1200×630 jpg for link previews.
## Client pictures (`lib/company-images.ts`)
`company.photo` (a person): one img, `object-cover`. If `company.logoDark`: render both imgs, `cdnFull(logo)` class `logo-for-light w-full h-full object-contain` + `cdnFull(logoDark)` class `logo-for-dark w-full h-full object-contain`; else one img `w-full h-full object-contain`. `.logo-for-dark/.logo-for-light` live in `globals.css`.
