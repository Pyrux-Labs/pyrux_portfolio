# Structure (path: role)
app/globals.css: CSS vars, dark/light themes, keyframes
app/layout.tsx: root (Manrope, anti-FOUC, JSON-LD)
app/not-found.tsx · app/sitemap.ts
app/[locale]/layout.tsx: LocaleProvider+StarBackground+ThemeToggle+LanguageToggle+Footer+Toaster
app/[locale]/page.tsx: landing (Server Component)
app/[locale]/projects/page.tsx + app/[locale]/clients/page.tsx: both render components/gallery/GalleryPage.tsx
app/[locale]/pricing/page.tsx · app/[locale]/[id]/page.tsx: profile (/es/gino-giorgi)
components/layout/: Footer, LanguageToggle, ThemeToggle
components/ui/: domain-free primitives: BackLink ("← Volver al inicio", self-translating), Badge, ContactIcon, ExternalLinkButton, FeatureCard (icon+title+desc+hover; Services, MaintenanceGrid), MaintenanceIcon, Modal (reusable base), PageHeading (h1+subtitle), Section, ServiceIcon, StarBackground, TechIcon
components/common/ (used in 2+ pages): CompanyCard, CompanyModal, CreatorPreview (creator photo lightbox, single image, z-60), ImagePreview (project carousel lightbox prev/next, z-60), ProjectCard, ProjectModal
components/gallery/: GalleryPage (metadata + shell of /projects and /clients), ItemGallery (type="projects"|"clients", creatorId filters)
components/home/ (landing only): ContactUs, FeaturedWork (projects+clients carousel), Hero, HeroButtons, Services, Team, TechStack
components/creator/CreatorHeader.tsx: photo, name, role, bio, social links, CV download
components/pricing/: FAQAccordion, FAQSection, MaintenanceGrid, PackageCard, PackageCarousel, PackageSection, PricingHeader, ProcessSection
data/: companies (Record<Locale,Company[]>), contacts, creators (Record<Locale,Creator[]>), faq, packages (plans+prices), projects (Record<Locale,Project[]> + getProjectsByCreator()), services, steps, technologies
hooks/: useCopyToClipboard, useDragScroll (carousel drag; lazy setPointerCapture only after 5px move), useDraggableMarquee, useSwipeTrigger (swipe direction, mobile only, threshold 60px)
i18n/: config, locale-provider.tsx, navigation, request, routing
lib/: animations.ts (reusable Framer variants), cloudinary.ts (cdnThumb, cdnFull, cdnShare), company-images.ts (logo or photo of a client), page-transition.tsx (PageTransitionProvider + AnimatedPage, swipe nav), utils.ts
messages/: es.json, en.json
public/: Pyrux-logo.svg, og-image.png, robots.txt, privacy.html (Vercel serves it ONLY at /privacy; /privacy.html = 404), projects/ (captures, x.webp + x-sm.webp), clients/ (photos), cv/
types/index.ts: Project, Company, Creator, Technology, SocialLinks, ServiceItem
types/pricing.types.ts: ServicePackage, MaintenanceItem, FAQItem, ProcessStep
