// ═══════════════════════════════════════════════
// Page /[locale]/pricing
// ═══════════════════════════════════════════════

import type { Metadata } from "next";
import { faqItems } from "@/data/faq";
import { packages } from "@/data/packages";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/config";
import BackLink from "@/components/ui/BackLink";
import PricingHeader from "@/components/pricing/PricingHeader";
import PackageSection from "@/components/pricing/PackageSection";
import ProcessSection from "@/components/pricing/ProcessSection";
import FAQSection from "@/components/pricing/FAQSection";

interface PricingPageProps {
	params: Promise<{ locale: string }>;
}

const BASE_URL = "https://www.pyrux.com.ar";

export async function generateMetadata({ params }: PricingPageProps): Promise<Metadata> {
	const { locale } = await params;
	const isEs = locale === "es";
	const url = `${BASE_URL}/${locale}/pricing`;
	const fromPrice = packages[locale as Locale][0].price;

	return {
		title: isEs ? "Precios y Paquetes — Pyrux" : "Pricing & Packages — Pyrux",
		description: isEs
			? `Paquetes de desarrollo web desde ${fromPrice}, sin pago inicial. Landing pages, sitios corporativos y e-commerce, con código a medida y soporte incluido.`
			: `Web development packages from ${fromPrice}, no upfront payment. Landing pages, corporate sites and e-commerce, with custom code and support included.`,
		alternates: {
			canonical: url,
			languages: {
				es: `${BASE_URL}/es/pricing`,
				en: `${BASE_URL}/en/pricing`,
				"x-default": `${BASE_URL}/es/pricing`,
			},
		},
		openGraph: {
			title: isEs ? "Precios y Paquetes — Pyrux" : "Pricing & Packages — Pyrux",
			description: isEs
				? "Paquetes de desarrollo web profesional. Landing pages, sitios corporativos, e-commerce y más."
				: "Professional web development packages. Landing pages, corporate sites, e-commerce and more.",
			url,
			locale: isEs ? "es_AR" : "en_US",
			images: [{ url: `${BASE_URL}/og-image.png`, type: "image/png", width: 1200, height: 630, alt: isEs ? "Precios — Pyrux" : "Pricing — Pyrux" }],
		},
		twitter: {
			card: "summary_large_image",
			title: isEs ? "Precios y Paquetes — Pyrux" : "Pricing & Packages — Pyrux",
			description: isEs
				? "Paquetes de desarrollo web profesional."
				: "Professional web development packages.",
			images: [`${BASE_URL}/og-image.png`],
		},
	};
}

export default async function PricingPage({ params }: PricingPageProps) {
	const { locale } = await params;
	const isEs = locale === "es";
	const url = `${BASE_URL}/${locale}/pricing`;

	const breadcrumb = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{ "@type": "ListItem", position: 1, name: isEs ? "Inicio" : "Home", item: `${BASE_URL}/${locale}` },
			{ "@type": "ListItem", position: 2, name: isEs ? "Precios" : "Pricing", item: url },
		],
	});

	const serviceSchema = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "ItemList",
		itemListElement: services[locale as Locale].map((s, i) => ({
			"@type": "ListItem",
			position: i + 1,
			item: {
				"@type": "Service",
				name: s.title,
				description: s.desc,
				provider: { "@type": "Organization", name: "Pyrux", url: BASE_URL },
				areaServed: { "@type": "Country", name: "Argentina" },
			},
		})),
	});

	const faqSchema = JSON.stringify({
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: faqItems[locale as Locale].map((item) => ({
			"@type": "Question",
			name: item.question,
			acceptedAnswer: { "@type": "Answer", text: item.answer },
		})),
	});

	return (
		<>
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumb }} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceSchema }} />
			<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
			<main className="w-full max-w-content mx-auto flex-1 flex flex-col px-4 pt-20 pb-8 min-[481px]:px-6 min-[481px]:pb-10">
				<BackLink />
				<PricingHeader />
				<PackageSection />
				<ProcessSection />
				<FAQSection />
			</main>
		</>
	);
}
