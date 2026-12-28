// ═══════════════════════════════════════════════
// Datos de creadores — Pyrux Portfolio
// id = dirección del perfil (/es/gino-giorgi). Si cambia, sumar la
//      redirección en vercel.json: los links viejos ya están repartidos.
// ═══════════════════════════════════════════════

import type { Creator } from "@/types";
import type { Locale } from "@/i18n/config";

export const creators: Record<Locale, Creator[]> = {
	es: [
		{
			id: "gino-giorgi",
			name: "Gino Giorgi",
			bio: "Desarrollador full stack enfocado en frontend y arquitectura web. Experiencia construyendo productos digitales, priorizando performance, escalabilidad y experiencia de usuario. Experto en sistemas operativos y en creación de sistemas de automatización avanzados.",
			image: "IMG-20240812-WA0010_rtudxv",
			photos: ["IMG-20240812-WA0010_rtudxv"],
			role: "Cofundador, a cargo de la ingeniería en sistemas",
			cv: "/cv/Gino-Giorgi-CV-ES.pdf",
			socialLinks: {
				linkedin: "https://www.linkedin.com/in/ginorubengiorgi/",
				github: "https://github.com/ginogiorgi",
				email: "ginorubengiorgi@pyrux.com.ar",
			},
		},
		{
			id: "juan-manuel-garcia",
			name: "Juan Manuel García",
			bio: "Desarrollador full-stack. Con experiencia en desarrollo web moderno, sistemas a medida y automatización de procesos. Siempre buscando aprender y aplicar nuevas herramientas para crear soluciones eficientes y de calidad.",
			image: "1745668442474_zltxry",
			photos: ["1745668442474_zltxry"],
			role: "Full-Stack Developer",
			socialLinks: {
				linkedin: "https://www.linkedin.com/in/juan-manuel-garcia-99952b270/",
				github: "https://github.com/LittleBigPants",
				email: "juanmanuelgarcia@pyrux.com.ar",
			},
		},
	],
	en: [
		{
			id: "gino-giorgi",
			name: "Gino Giorgi",
			bio: "Full-stack developer focused on frontend and web architecture. Experienced in building digital products with a priority on performance, scalability, and user experience. Expert in operating systems and advanced automation systems.",
			image: "IMG-20240812-WA0010_rtudxv",
			photos: ["IMG-20240812-WA0010_rtudxv"],
			role: "Co-founder, Head of Systems Engineering",
			cv: "/cv/Gino-Giorgi-CV-EN.pdf",
			socialLinks: {
				linkedin: "https://www.linkedin.com/in/ginorubengiorgi/",
				github: "https://github.com/ginogiorgi",
				email: "ginorubengiorgi@pyrux.com.ar",
			},
		},
		{
			id: "juan-manuel-garcia",
			name: "Juan Manuel García",
			bio: "Full-stack developer with experience in modern web development, custom systems, and process automation. Always looking to learn and apply new tools to create efficient, high-quality solutions.",
			image: "1745668442474_zltxry",
			photos: ["1745668442474_zltxry"],
			role: "Full-Stack Developer",
			socialLinks: {
				linkedin: "https://www.linkedin.com/in/juan-manuel-garcia-99952b270/",
				github: "https://github.com/LittleBigPants",
				email: "juanmanuelgarcia@pyrux.com.ar",
			},
		},
	],
};

// Funciones auxiliares
export function getCreatorById(id: string, locale: Locale): Creator | undefined {
	return creators[locale].find((c) => c.id === id);
}
