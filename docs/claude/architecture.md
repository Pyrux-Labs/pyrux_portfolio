# Architecture
## Landing `app/[locale]/page.tsx`
`<main>`: Hero · HeroButtons (CTAs Contacto|Precios) · FeaturedWork (Pyrux projects + clients carousels) · Services · Team · ContactUs · StatsBar (metrics: projects, clients, years) · TechStack. StarBackground+Footer come from `[locale]/layout.tsx`, not per page.
## Project filtering
`creatorId:"pyrux"` → studio projects (landing + /projects); `"gino"`/`"juan"` → personal, on their profiles. `ItemGallery` gets `creatorId` and filters.
## i18n
`app/page.tsx` reads `navigator.language` → redirect /es|/en; `vercel.json` `/`→`/es` on Vercel. Server: `getTranslations`; client: `useTranslations` + `useLocale()`. Bilingual data: `Record<Locale,T[]>` in `data/`.
## Images
All on Cloudinary (`dj95v7mro`); `data/` holds public IDs (no URL). `cdnThumb(id)` → `q_40,w_600,f_webp` (cards, thumbs); `cdnFull(id)` → `q_auto,f_auto` (modals, lightboxes, profile photos). Paths starting `/` pass untransformed (local fallback).
## Themed company logos
If `company.logoDark`: render both imgs, `cdnFull(logo)` class `logo-for-light w-full h-full object-contain` + `cdnFull(logoDark)` class `logo-for-dark w-full h-full object-contain`; else one img `w-full h-full object-contain`. `.logo-for-dark/.logo-for-light` live in `globals.css`.
