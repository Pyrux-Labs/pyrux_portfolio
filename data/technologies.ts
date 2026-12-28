// ═══════════════════════════════════════════════
// Datos de tecnologías — Pyrux Portfolio
// ═══════════════════════════════════════════════

import type { Technology } from "@/types";

export const technologies: Technology[] = [
	// ── Featured (12) — orden por importancia ──
	{ id: "nextjs",           name: "Next.js",          icon: "SiNextdotjs",           category: "frontend", featured: true },
	{ id: "react",            name: "React",            icon: "SiReact",               category: "frontend", featured: true },
	{ id: "typescript",       name: "TypeScript",       icon: "SiTypescript",          category: "frontend", featured: true },
	{ id: "nodejs",           name: "Node.js",          icon: "SiNodedotjs",           category: "backend",  featured: true },
	{ id: "tailwindcss",      name: "Tailwind CSS",     icon: "SiTailwindcss",         category: "frontend", featured: true },
	{ id: "postgresql",       name: "PostgreSQL",       icon: "SiPostgresql",          category: "database", featured: true },
	{ id: "supabase",         name: "Supabase",         icon: "SiSupabase",            category: "database", featured: true },
	{ id: "react-native",     name: "React Native",     icon: "TbBrandReactNative",    category: "mobile",   featured: true },
	{ id: "claude",           name: "Claude",           icon: "SiClaude",              category: "other",    featured: true },
	{ id: "google-seo",       name: "Google SEO",       icon: "SiGoogle",              category: "other",    featured: true },
	{ id: "figma",            name: "Figma",            icon: "SiFigma",               category: "other",    featured: true },
	{ id: "vercel",           name: "Vercel",           icon: "SiVercel",              category: "devops",   featured: true },

	// ── Ver más — orden por importancia ──
	{ id: "javascript",       name: "JavaScript",       icon: "SiJavascript",          category: "frontend", featured: false },
	{ id: "python",           name: "Python",           icon: "SiPython",              category: "backend",  featured: false },
	{ id: "mercado-pago",     name: "Mercado Pago",     icon: "SiMercadopago",         category: "other",    featured: false },
	{ id: "strapi",           name: "Strapi",           icon: "SiStrapi",              category: "backend",  featured: false },
	{ id: "expo",             name: "Expo",             icon: "SiExpo",                category: "mobile",   featured: false },
	{ id: "framer-motion",    name: "Framer Motion",    icon: "SiFramer",              category: "frontend", featured: false },
	{ id: "three-js",         name: "Three.js",         icon: "SiThreedotjs",          category: "frontend", featured: false },
	{ id: "shadcn-ui",        name: "shadcn/ui",        icon: "SiShadcnui",            category: "frontend", featured: false },
	{ id: "mcp",              name: "MCP",              icon: "TbPlugConnected",       category: "other",    featured: false },
	{ id: "google-analytics", name: "Google Analytics", icon: "SiGoogleanalytics",     category: "other",    featured: false },
	{ id: "search-console",   name: "Search Console",   icon: "SiGooglesearchconsole", category: "other",    featured: false },
	{ id: "lighthouse",       name: "Lighthouse",       icon: "SiLighthouse",          category: "other",    featured: false },
	{ id: "playwright",       name: "Playwright",       icon: "TbMasksTheater",        category: "other",    featured: false },
	{ id: "docker",           name: "Docker",           icon: "SiDocker",              category: "devops",   featured: false },
	{ id: "git",              name: "Git",              icon: "SiGit",                 category: "devops",   featured: false },
	{ id: "github",           name: "GitHub",           icon: "SiGithub",              category: "devops",   featured: false },
	{ id: "github-actions",   name: "GitHub Actions",   icon: "SiGithubactions",       category: "devops",   featured: false },
	{ id: "express",          name: "Express",          icon: "SiExpress",             category: "backend",  featured: false },
	{ id: "django",           name: "Django",           icon: "SiDjango",              category: "backend",  featured: false },
	{ id: "cloudflare",       name: "Cloudflare",       icon: "SiCloudflare",          category: "devops",   featured: false },
	{ id: "sentry",           name: "Sentry",           icon: "SiSentry",              category: "devops",   featured: false },
	{ id: "vitest",           name: "Vitest",           icon: "SiVitest",              category: "other",    featured: false },
	{ id: "testing-library",  name: "Testing Library",  icon: "SiTestinglibrary",      category: "other",    featured: false },
	{ id: "tanstack-query",   name: "TanStack Query",   icon: "SiReactquery",          category: "frontend", featured: false },
	{ id: "zod",              name: "Zod",              icon: "SiZod",                 category: "backend",  featured: false },
	{ id: "next-intl",        name: "next-intl",        icon: "TbLanguage",            category: "frontend", featured: false },
	{ id: "pwa",              name: "PWA",              icon: "SiPwa",                 category: "frontend", featured: false },
	{ id: "html",             name: "HTML5",            icon: "SiHtml5",               category: "frontend", featured: false },
	{ id: "css",              name: "CSS3",             icon: "SiCss3",                category: "frontend", featured: false },
	{ id: "vite",             name: "Vite",             icon: "SiVite",                category: "frontend", featured: false },
	{ id: "cloudinary",       name: "Cloudinary",       icon: "SiCloudinary",          category: "other",    featured: false },
	{ id: "sqlite",           name: "SQLite",           icon: "SiSqlite",              category: "database", featured: false },
	{ id: "telegram",         name: "Telegram",         icon: "SiTelegram",            category: "other",    featured: false },
	{ id: "linux",            name: "Linux",            icon: "SiLinux",               category: "devops",   featured: false },
];

// Funciones auxiliares
export function getTechnologyById(id: string): Technology | undefined {
	return technologies.find((t) => t.id === id);
}

export function getFeaturedTechnologies(): Technology[] {
	return technologies.filter((t) => t.featured);
}

export function getTechnologiesByCategory(
	category: Technology["category"]
): Technology[] {
	return technologies.filter((t) => t.category === category);
}

export const technologyCategories: {
	id: Technology["category"];
	label: string;
}[] = [
	{ id: "frontend", label: "Frontend" },
	{ id: "backend", label: "Backend" },
	{ id: "database", label: "Bases de Datos" },
	{ id: "mobile", label: "Mobile" },
	{ id: "devops", label: "DevOps & Tools" },
	{ id: "other", label: "Otros" },
];
