// ═══════════════════════════════════════════════
// Contact data — contact items and email
// ═══════════════════════════════════════════════

import type { ContactItem } from "@/types";
import type { Locale } from "@/i18n/config";

export const CONTACT_EMAIL = "pyrux@pyrux.com.ar";

/** Único lugar donde está el número: lo usan todos los botones de WhatsApp. */
const WHATSAPP_NUMBER = "5493518796886";

export function whatsappUrl(message?: string): string {
	return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export const contactItems: Record<Locale, ContactItem[]> = {
	es: [
		{
			label: "LinkedIn",
			sublabel: "Conectá con nosotros",
			icon: "LinkedIn",
			href: "https://linkedin.com/company/pyrux",
			hoverBorder: "var(--linkedin-color)",
			hoverShadow: "var(--linkedin-shadow)",
			hoverIcon: "var(--linkedin-color)",
		},
		{
			label: "Email",
			sublabel: "Mandanos un mensaje",
			icon: "Email",
			action: "copy-email",
			hoverBorder: "var(--gold-bright)",
			hoverShadow: "var(--shadow-gold-soft)",
			hoverIcon: "var(--gold-bright)",
		},
		{
			label: "WhatsApp",
			sublabel: "Chateá con nosotros",
			icon: "WhatsApp",
			href: whatsappUrl(),
			hoverBorder: "var(--whatsapp-color)",
			hoverShadow: "var(--whatsapp-shadow)",
			hoverIcon: "var(--whatsapp-color)",
		},
		{
			label: "Instagram",
			sublabel: "Seguinos en Instagram",
			icon: "Instagram",
			href: "https://www.instagram.com/pyrux_labs",
			hoverBorder: "var(--instagram-color)",
			hoverShadow: "var(--instagram-shadow)",
			hoverIcon: "var(--instagram-color)",
		},
	],
	en: [
		{
			label: "LinkedIn",
			sublabel: "Connect with us",
			icon: "LinkedIn",
			href: "https://linkedin.com/company/pyrux",
			hoverBorder: "var(--linkedin-color)",
			hoverShadow: "var(--linkedin-shadow)",
			hoverIcon: "var(--linkedin-color)",
		},
		{
			label: "Email",
			sublabel: "Send us a message",
			icon: "Email",
			action: "copy-email",
			hoverBorder: "var(--gold-bright)",
			hoverShadow: "var(--shadow-gold-soft)",
			hoverIcon: "var(--gold-bright)",
		},
		{
			label: "WhatsApp",
			sublabel: "Chat with us",
			icon: "WhatsApp",
			href: whatsappUrl(),
			hoverBorder: "var(--whatsapp-color)",
			hoverShadow: "var(--whatsapp-shadow)",
			hoverIcon: "var(--whatsapp-color)",
		},
		{
			label: "Instagram",
			sublabel: "Follow us on Instagram",
			icon: "Instagram",
			href: "https://www.instagram.com/pyrux_labs",
			hoverBorder: "var(--instagram-color)",
			hoverShadow: "var(--instagram-shadow)",
			hoverIcon: "var(--instagram-color)",
		},
	],
};
