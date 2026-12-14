# Structure (path: role)
app/globals.css: CSS vars, dark/light themes, keyframes
app/layout.tsx: root (Manrope, anti-FOUC, JSON-LD)
app/not-found.tsx · app/sitemap.ts
app/page.tsx: redirect → /{locale}
app/[locale]/layout.tsx: LocaleProvider+StarBackground+ThemeToggle+LanguageToggle+Footer+Toaster
app/[locale]/page.tsx: landing (Server Component)
app/[locale]/[type]/page.tsx: /projects + /clients
app/[locale]/pricing/page.tsx · app/[locale]/creator/[id]/page.tsx
components/layout/: Footer, LanguageToggle, ThemeToggle
components/ui/: domain-free primitives: BackLink ("← Volver al inicio", self-translating), Badge, ContactIcon, ExternalLinkButton, FeatureCard (icon+title+desc+hover; Services, MaintenanceGrid), MaintenanceIcon, Modal (reusable base), PageHeading (h1+subtitle), Section, ServiceIcon, StarBackground, TechIcon
components/common/ (used in 2+ pages): CompanyCard, CompanyModal, CreatorPreview (creator photo lightbox, single image, z-60), ImagePreview (project carousel lightbox prev/next, z-60), ProjectCard, ProjectModal
components/gallery/ItemGallery.tsx: type="projects"|"clients", creatorId filters
components/home/ (landing only): ContactUs, FeaturedWork (projects+clients carousel), Hero, HeroButtons, Services, Team, TechStack
components/creator/CreatorHeader.tsx: photo, name, role, bio, social links
components/pricing/: FAQAccordion, FAQSection, MaintenanceGrid, PackageCard, PackageCarousel, PackageSection, PricingHeader, ProcessSection
data/: companies (Record<Locale,Company[]>), contacts, creators (Record<Locale,Creator[]>), faq, packages (plans+prices), projects (Record<Locale,Project[]> + getProjectsByCreator()), services, steps, technologies
hooks/: useCopyToClipboard, useDragScroll (carousel drag; lazy setPointerCapture only after 5px move), useDraggableMarquee, useSwipeTrigger (swipe direction, mobile only, threshold 60px)
i18n/: config, locale-provider.tsx, navigation, request, routing
lib/: animations.ts (reusable Framer variants), cloudinary.ts (cdnThumb, cdnFull), gtag.ts (typed window.gtag wrapper, GA4 events), page-transition.tsx (PageTransitionProvider + AnimatedPage, swipe nav), utils.ts
messages/: es.json, en.json
public/: Pyrux-logo.svg, og-image.png, robots.txt
types/index.ts: Project, Company, Creator, Technology, SocialLinks, ServiceItem
types/pricing.types.ts: ServicePackage, MaintenanceItem, FAQItem, ProcessStep
