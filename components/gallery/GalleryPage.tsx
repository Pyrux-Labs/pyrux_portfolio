// ═══════════════════════════════════════════════
// Página de /projects y /clients (las rutas están en app/[locale]/)
// ═══════════════════════════════════════════════

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import BackLink from "@/components/ui/BackLink";
import PageHeading from "@/components/ui/PageHeading";
import ItemGallery from "@/components/gallery/ItemGallery";

type GalleryType = "projects" | "clients";

export interface GalleryRouteProps {
	params: Promise<{ locale: string }>;
}

const BASE_URL = "https://www.pyrux.com.ar";

const meta = {
	projects: {
		es: {
			title: "Proyectos — Pyrux",
			description: "Webs, sistemas y aplicaciones que resuelven problemas reales. Todo lo que construimos, acá.",
			short: "Todo lo que construimos, acá.",
			breadcrumb: "Proyectos",
		},
		en: {
			title: "Projects — Pyrux",
			description: "Websites, systems and apps that solve real problems. Everything we've built, right here.",
			short: "Everything we've built, right here.",
			breadcrumb: "Projects",
		},
	},
	clients: {
		es: {
			title: "Clientes — Pyrux",
			description: "Cada cliente es un problema resuelto. Conocé a quienes confían en Pyrux.",
			short: "Quienes confían en Pyrux.",
			breadcrumb: "Clientes",
		},
		en: {
			title: "Clients — Pyrux",
			description: "Every client is a problem solved. Meet the people who trust Pyrux.",
			short: "The people who trust Pyrux.",
			breadcrumb: "Clients",
		},
	},
} satisfies Record<GalleryType, Record<"es" | "en", Record<string, string>>>;

export async function galleryMetadata(type: GalleryType, { params }: GalleryRouteProps): Promise<Metadata> {
	const { locale } = await params;
	const lang = locale === "es" ? "es" : "en";
	const { title, description, short } = meta[type][lang];
	const url = `${BASE_URL}/${locale}/${type}`;

	return {
		title,
		description,
		alternates: {
			canonical: url,
			languages: {
				es: `${BASE_URL}/es/${type}`,
				en: `${BASE_URL}/en/${type}`,
				"x-default": `${BASE_URL}/es/${type}`,
			},
		},
		openGraph: {
			title,
			description: short,
			url,
			locale: locale === "es" ? "es_AR" : "en_US",
			images: [{ url: `${BASE_URL}/og-image.png`, type: "image/png", width: 1200, height: 630, alt: title }],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description: short,
			images: [`${BASE_URL}/og-image.png`],
		},
	};
}

export default async function GalleryPage({ type, params }: GalleryRouteProps & { type: GalleryType }) {
	const { locale } = await params;
	const lang = locale === "es" ? "es" : "en";
	const namespace = type === "projects" ? "ProjectsPage" : "ClientsPage";
	const t = await getTranslations({ locale, namespace });
	const url = `${BASE_URL}/${locale}/${type}`;

	const breadcrumb = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: locale === "es" ? "Inicio" : "Home", item: `${BASE_URL}/${locale}` },
			{ "@type": "ListItem", position: 2, name: meta[type][lang].breadcrumb, item: url },
		],
	});

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
			<main className="w-full max-w-content mx-auto flex-1 flex flex-col px-4 pt-20 pb-8 min-[481px]:px-6 min-[481px]:pb-10">
				<BackLink />
				<PageHeading title={t("title")} subtitle={t("subtitle")} />
				<ItemGallery type={type} creatorId={type === "projects" ? "pyrux" : undefined} />
			</main>
		</>
	);
}
