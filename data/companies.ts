// ═══════════════════════════════════════════════
// Datos de clientes — Pyrux Portfolio
// Empresas (logo) y particulares (photo), todos juntos. Comentarios:
// textuales o editados con el OK del cliente, nunca inventados.
// ═══════════════════════════════════════════════

import type { Company } from "@/types";
import type { Locale } from "@/i18n/config";

export const companies: Record<Locale, Company[]> = {
	es: [
		{
			id: "medmind",
			name: "MedMind",
			logo: "medmind_g9qz2p",
			logoDark: "medmind_blanco_ips9x1",
			summary: "Empresa de traducción especializada en medicina y educación, entre español e inglés. Trabajan con instituciones de salud, clínicas, universidades y profesionales con documentación sensible. Precisión técnica y confidencialidad en cada traducción.",
			workDescription:
				"Sitio web institucional bilingüe con landing page, sección sobre la empresa, formulario de contacto y blog de artículos gestionado desde un CMS a medida.",
			websiteUrl: "https://medmind.com.ar",
			testimonial:
				"Desde el primer contacto demostraron ser un equipo profesional y comprometido. Cumplieron los tiempos, comunicaron claro y el resultado superó nuestras expectativas. Los recomendamos sin dudarlo.",
		},
		{
			id: "franco-araya",
			name: "Franco Araya",
			photo: "/clients/franco-araya.webp",
			summary: "Profesor de inglés y auxiliar bilingüe. Hace cinco años que prepara alumnos para rendir el First de Cambridge. Hoy enseña en una plataforma propia, donde cada uno practica con ejercicios que se generan solos.",
			workDescription: "Web para clases online con ejercicios virtuales autogenerados.",
			testimonial:
				"Un trabajo muy prolijo y responsable, en tiempo y forma. Me dejaron intervenir para que la web quedara a mi gusto y hoy tengo una herramienta de trabajo hermosa. Más que contento de haber contratado a Pyrux.",
		},
	],
	en: [
		{
			id: "medmind",
			name: "MedMind",
			logo: "medmind_g9qz2p",
			logoDark: "medmind_blanco_ips9x1",
			summary: "Translation company specialized in medicine and education, between Spanish and English. They work with health institutions, clinics, universities, and professionals with sensitive documentation. Technical accuracy and confidentiality in every translation.",
			workDescription:
				"Bilingual institutional website with landing page, about section, contact form, and an article blog managed through a custom-built CMS.",
			websiteUrl: "https://medmind.com.ar",
			testimonial:
				"From the first contact they proved to be a professional and committed team. They met deadlines, communicated clearly, and the result exceeded our expectations. We recommend them without hesitation.",
		},
		{
			id: "franco-araya",
			name: "Franco Araya",
			photo: "/clients/franco-araya.webp",
			summary: "English teacher and bilingual assistant. For five years he has been preparing students for Cambridge's B2 First exam. Today he teaches on his own platform, where each of them practices with exercises that generate themselves.",
			workDescription: "Website for online classes with self-generated virtual exercises.",
			testimonial:
				"Very careful and responsible work, delivered on time. They let me take part so the site turned out the way I wanted, and now I have a beautiful tool to work with. More than happy to have hired Pyrux.",
		},
	],
};

// Funciones auxiliares
export function getCompanyById(id: string, locale: Locale): Company | undefined {
	return companies[locale].find((c) => c.id === id);
}
