<div align="center">

<img src="public/Pyrux-logo.svg" alt="Pyrux Logo" width="80" />

# Pyrux Portfolio

**The official web presence for Pyrux — a two-person studio building modern websites, custom systems, and digital solutions.**

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EE4B96?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub_Pages-222?style=flat-square&logo=github)](https://pages.github.com/)

[**Live Site**](https://www.pyrux.com.ar) · [**Pricing**](https://www.pyrux.com.ar/en/pricing) · [**Projects**](https://www.pyrux.com.ar/en/projects)

</div>

---

## What is this?

A production-ready portfolio site showcasing Pyrux's services, clients, team, and pricing. It's fully bilingual (Spanish / English), supports dark and light modes, and is deployed as a static site on Vercel — zero server, zero backend, just fast pre-rendered HTML.

---

## Features

### UI & Experience
- **Draggable carousels** — infinite scroll with mouse drag and touch swipe, velocity-based inertia
- **Interactive modals** — project details with image carousel, client testimonials, team member profiles
- **Bottom sheet modals on mobile** — slide-in from bottom with drag-to-dismiss handle
- **Dark / Light mode** — CSS variable design system, persisted to localStorage with FOUC prevention
- **Bilingual (ES / EN)** — powered by `next-intl`, language toggled client-side without page reload
- **Animated hero** — floating SVG logo with gradient-shift keyframe animation
- **Vertical timeline** — process section with staggered scroll animations and decorative step numbers
- **One-tap WhatsApp contact** — from the hero, every plan and the contact section

### Architecture
- **Static export** — full SSG via `output: 'export'`, no server required
- **React 19 + React Compiler** — automatic memoization, zero manual `useMemo`/`useCallback`
- **Server / Client component pattern** — every route is a Server Component (metadata and composition); Client Components hold only the interactive parts
- **Modular pricing page** — fully decomposed into cards, sections, data files, and types
- **All content in `data/`** — locale-aware static arrays, no fetching, no CMS

### SEO
- Structured data (JSON-LD): `Organization`, `LocalBusiness`, `WebSite`, `FAQPage`, `BreadcrumbList`
- Dynamic `sitemap.ts` including every profile
- `hreflang` alternate links for bilingual indexing
- Per-route `metadata` with OG and Twitter card images
- Canonical URLs on every page

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.1.6 (App Router) |
| UI | React 19.2.3 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion 12 |
| Icons | Lucide React + React Icons |
| i18n | next-intl 4 |
| Toasts | Sonner 2 |
| Compiler | babel-plugin-react-compiler |
| Deploy | Vercel (static export) |

---

## Project Structure

```
pyrux_portfolio/
├── app/
│   ├── layout.tsx                # Root layout — metadata, theme, structured data
│   ├── globals.css               # CSS variable design system
│   ├── sitemap.ts · not-found.tsx
│   └── [locale]/                 # /es and /en
│       ├── page.tsx              # Landing
│       ├── projects/ · clients/ · pricing/
│       └── [id]/                 # Profiles: /es/gino-giorgi
├── components/
│   ├── home/ · pricing/ · creator/ · gallery/
│   ├── common/                   # Project and client cards and modals
│   ├── ui/                       # Section, Badge, Modal, TechIcon, StarBackground…
│   └── layout/                   # ThemeToggle, LanguageToggle, Footer
├── data/                         # All content (locale-aware)
├── messages/                     # UI copy: es.json, en.json
├── hooks/ · lib/ · i18n/ · types/
└── public/                       # Captures, client photos, CVs
```

---

## Getting Started

```bash
# Clone
git clone https://github.com/your-username/pyrux_portfolio.git
cd pyrux_portfolio/pyrux_portfolio

# Install
npm install

# Dev server (Turbopack)
npm run dev

# Production build (static export → out/)
npm run build

# Lint
npm run lint
```

> All commands run from the `pyrux_portfolio/` subdirectory.

---

## Design System

The site uses a CSS variable design system defined in `globals.css` with two complete themes (dark default, light mode):

```css
/* Core tokens — fully inverted in light mode */
--color-bg            /* Deep background */
--color-surface       /* Card / surface */
--color-surface-elevated
--color-text          /* Primary text */
--color-text-secondary
--color-text-muted
--color-coral         /* Primary accent */
--color-cyan          /* Secondary accent */
```

All Tailwind utilities reference these variables — no hardcoded color values anywhere in the codebase.

---

## Animation Patterns

All animations use Framer Motion. The standard pattern for staggered scroll entrance:

```tsx
const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

<motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}>
  {items.map((item) => (
    <motion.div key={item.id} variants={item} />
  ))}
</motion.div>
```

Rules:
- Never `useEffect` for animations — always Framer Motion
- Never inline styles — always Tailwind utilities
- All transitions minimum 600ms with `ease-in-out`

---

## Deployment

Push to `main` deploys to Vercel: it runs `npm run build` and serves the static files in `out/`. Redirects and headers live in `vercel.json`.

No server, no database, no runtime — pure static HTML/CSS/JS.

---

## Content

All content lives in `data/` as TypeScript arrays. To update content:

- **Projects** → `data/projects.ts`
- **Clients / Companies** → `data/companies.ts`
- **Team members** → `data/creators.ts`
- **Technologies** → `data/technologies.ts`
- **UI copy** → `messages/es.json` and `messages/en.json`

No code changes needed — just edit the data files.

---

<div align="center">

Built by [Gino Giorgi](https://github.com/ginogiorgi) and [Juan Manuel García](https://github.com/LittleBigPants) · [pyrux.com.ar](https://www.pyrux.com.ar)

</div>
