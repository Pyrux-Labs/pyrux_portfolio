// ═══════════════════════════════════════════════
// Datos de proyectos — Pyrux Portfolio
// creatorId: "pyrux" para proyectos del estudio,
//            ID del creador para proyectos personales
// images: Cloudinary public IDs (sin extensión, sin carpeta)
//         o "/projects/x.webp" (public/, con su x-sm.webp al lado)
// El orden de projectsBase es el orden en que se muestran.
// ═══════════════════════════════════════════════

import type { Project } from "@/types";
import type { Locale } from "@/i18n/config";

// ── Tipos internos ────────────────────────────

type ProjectBase = Omit<Project, "title" | "description" | "shortDescription">;
type ProjectTranslation = Pick<Project, "title" | "description" | "shortDescription">;

// ── Data base (locale-independiente) ─────────

const projectsBase: ProjectBase[] = [
	// ── Proyectos del estudio (Pyrux) ─────────────
	{
		id: "landing_page_medmind",
		technologies: [
			"nextjs",
			"react",
			"typescript",
			"tailwindcss",
			"supabase",
			"framer-motion",
			"vercel",
		],
		images: [
			"/projects/medmind.webp",
			"/projects/medmind-inicio.webp",
			"/projects/medmind-nosotros.webp",
			"/projects/medmind-novedades.webp",
			"/projects/medmind-contacto.webp",
		],
		liveUrl: "https://www.medmind.com.ar",
		featured: true,
		date: "2026-01-01",
		creatorId: "pyrux",
	},
	{
		id: "cms_medmind",
		technologies: [
			"nextjs",
			"typescript",
			"supabase",
			"postgresql",
			"strapi",
			"nodejs",
			"express",
			"docker",
			"tailwindcss",
			"stripe",
		],
		images: [
			"/projects/medmind-panel.webp",
			"/projects/medmind-panel-lista.webp",
			"/projects/medmind-panel-vista.webp",
		],
		featured: true,
		date: "2026-12-01",
		creatorId: "pyrux",
	},
	{
		id: "pyrux_portfolio",
		technologies: ["nextjs", "react", "typescript", "tailwindcss", "framer-motion", "vercel"],
		images: [
			"/projects/pyrux.webp",
			"/projects/pyrux-inicio.webp",
			"/projects/pyrux-claro.webp",
			"/projects/pyrux-perfil.webp",
			"/projects/pyrux-proceso.webp",
			"/projects/pyrux-cel-proyectos.webp",
			"/projects/pyrux-cel-perfil.webp",
		],
		liveUrl: "https://www.pyrux.com.ar",
		featured: true,
		date: "2026-02-01",
		creatorId: "pyrux",
	},
	{
		id: "goal_planner",
		technologies: [
			"nextjs",
			"react",
			"typescript",
			"supabase",
			"postgresql",
			"react-native",
			"expo",
			"tailwindcss",
			"framer-motion",
			"mercado-pago",
			"pwa",
			"sentry",
		],
		images: [
			"/projects/goal-planner.webp",
			"/projects/goal-planner-hoy.webp",
			"/projects/goal-planner-calendario.webp",
			"/projects/goal-planner-estadisticas.webp",
			"/projects/goal-planner-cel-hoy.webp",
			"/projects/goal-planner-cel-objetivos.webp",
		],
		liveUrl: "https://www.goalplanner.com.ar",
		featured: true,
		date: "2026-01-01",
		creatorId: "pyrux",
	},

	// ── Proyectos personales — Gino (por orden de importancia) ──
	{
		id: "gino_tanda",
		technologies: [
			"nextjs",
			"react",
			"typescript",
			"three-js",
			"supabase",
			"postgresql",
			"tailwindcss",
			"vitest",
			"sentry",
			"github-actions",
		],
		images: [
			"/projects/tanda.webp",
			"/projects/tanda-penal.webp",
			"/projects/tanda-gol.webp",
			"/projects/tanda-modos.webp",
		],
		liveUrl: "https://tanda2026.com.ar",
		githubUrl: "https://github.com/ginogiorgi/tanda",
		featured: true,
		date: "2026-06-01",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_asistente",
		technologies: ["claude", "python", "nodejs", "telegram", "sqlite", "linux", "git"],
		images: [
			"/projects/assistant.webp",
			"/projects/assistant-dia.webp",
			"/projects/assistant-rutina.webp",
			"/projects/assistant-turnos.webp",
			"/projects/assistant-mensajes.webp",
		],
		featured: true,
		date: "2026-11-01",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_ecommerce_funcional",
		technologies: ["react", "javascript", "tailwindcss", "vite", "github-pages"],
		images: [
			"/projects/react-store.webp",
			"/projects/react-store-producto.webp",
			"/projects/react-store-carrito.webp",
		],
		liveUrl: "https://ginogiorgi.github.io/E-Commerse-React-Vite-Tailwind/login",
		featured: true,
		date: "2023-12-27",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_busqueda_animes",
		technologies: ["django", "python", "html", "css", "render", "github-pages"],
		images: [
			"/projects/geek-zone.webp",
			"/projects/geek-zone-buscador.webp",
			"/projects/geek-zone-ficha.webp",
		],
		liveUrl: "https://geekzone-r616.onrender.com/",
		featured: true,
		date: "2025-07-05",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_training_camp_2025",
		technologies: ["javascript", "python"],
		images: [
			"1_lkasp9",
			"2_bfgnt9",
			"3_pau5zh",
			"4_ed8psu",
			"5_renpdv",
			"6_kvuzrb",
			"7_sld8nx",
			"8_f8lufc",
			"9_r7qpxf",
		],
		githubUrl: "https://github.com/ginogiorgi/Training_Camp_Argentina_2025",
		featured: false,
		date: "2025-07-19",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_landing_moderna",
		technologies: ["nextjs", "react", "javascript", "css", "github-pages"],
		images: [
			"/projects/modern-landing.webp",
			"/projects/modern-landing-articulos.webp",
		],
		liveUrl: "https://ginogiorgi.github.io/modern_ui_ux_reactjs/",
		featured: false,
		date: "2025-11-09",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_todo_list",
		technologies: ["react", "javascript", "css", "github-pages"],
		images: ["/projects/todo-list.webp"],
		liveUrl: "https://ginogiorgi.github.io/curso-react-intro/",
		featured: false,
		date: "2023-12-03",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_ecommerce_basico",
		technologies: ["javascript", "html", "css", "github-pages"],
		images: ["/projects/basic-store.webp"],
		liveUrl: "https://ginogiorgi.github.io/cursoFrontendDeveloperJavascriptPractico/",
		featured: false,
		date: "2023-12-26",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_blog",
		technologies: ["javascript", "tailwindcss", "html", "css", "github-pages"],
		images: ["/projects/async-blog.webp"],
		liveUrl: "https://ginogiorgi.github.io/asyncLanding/",
		featured: false,
		date: "2023-05-28",
		creatorId: "gino-giorgi",
	},
	{
		id: "gino_work_in_progress",
		technologies: ["html", "css", "javascript", "github-pages"],
		images: ["/projects/work-in-progress.webp"],
		liveUrl: "https://ginogiorgi.github.io/workInProgress/",
		featured: false,
		date: "2023-05-05",
		creatorId: "gino-giorgi",
	},

	// ── Proyectos personales — Juan ───────────────
	{
		id: "job_finder",
		technologies: ["react", "typescript", "nodejs", "postgresql"],
		images: ["/projects/job-finder.webp"],
		featured: false,
		date: "2025-08-01",
		creatorId: "juan-manuel-garcia",
	},
	{
		id: "task_api",
		technologies: ["nodejs", "express", "postgresql", "docker"],
		images: ["/projects/task-api.webp"],
		featured: false,
		date: "2025-05-01",
		creatorId: "juan-manuel-garcia",
	},
	{
		id: "auth_boilerplate",
		technologies: ["nodejs", "typescript", "postgresql", "express"],
		images: ["/projects/auth-boilerplate.webp"],
		featured: false,
		date: "2025-02-01",
		creatorId: "juan-manuel-garcia",
	},
];

// ── Traducciones (título + descripciones) ────

const projectsI18n: Record<string, Record<Locale, ProjectTranslation>> = {
	landing_page_medmind: {
		es: {
			title: "MedMind",
			description:
				"Sitio web institucional para MedMind, empresa de traducción especializada en medicina y educación entre español e inglés. Incluye landing page, sección sobre la empresa, formulario de contacto y blog de artículos bilingüe. Diseñado para transmitir confianza y profesionalismo a instituciones de salud, clínicas y universidades. Desde que salió al aire, el sitio genera contactos nuevos todos los días. Dos semanas de desarrollo.",
			shortDescription:
				"Sitio institucional bilingüe para empresa de traducción en medicina y educación.",
		},
		en: {
			title: "MedMind",
			description:
				"Institutional website for MedMind, a translation company specialized in medicine and education between Spanish and English. Includes a landing page, about section, contact form, and bilingual article blog. Designed to convey trust and professionalism to health institutions, clinics, and universities. Since launch, the site has been generating new contacts every day. Two weeks of development.",
			shortDescription:
				"Bilingual institutional website for a medical and educational translation company.",
		},
	},
	cms_medmind: {
		es: {
			title: "CMS MedMind",
			description:
				"Panel de gestión a medida para el equipo de MedMind. Escriben la nota en español y en inglés, suben la foto, ven cómo va a quedar y la publican: aparece en el sitio al momento, sin tocar código. Pueden guardar borradores, publicar en un solo idioma y recuperar la clave por mail. Vive dentro del mismo sitio, así que no hay otro sistema que mantener.",
			shortDescription:
				"Panel propio para publicar novedades en dos idiomas, sin tocar código.",
		},
		en: {
			title: "MedMind CMS",
			description:
				"Custom management panel for the MedMind team. They write the article in Spanish and English, upload the photo, see how it will look and publish it: it appears on the site right away, no coding required. They can save drafts, publish in a single language and recover their password by email. It lives inside the same site, so there is no other system to maintain.",
			shortDescription:
				"Their own panel to publish news in two languages, no coding required.",
		},
	},
	pyrux_portfolio: {
		es: {
			title: "Portfolio Pyrux",
			description:
				"Este mismo sitio. Diseñado y desarrollado por Pyrux para mostrar el trabajo del estudio con la misma calidad que le entregamos a nuestros clientes. Animaciones con Framer Motion, internacionalización en español e inglés, deploy estático automático en Vercel. Dos semanas de desarrollo.",
			shortDescription:
				"El portfolio del estudio: animaciones, i18n y deploy estático. Dos semanas de desarrollo.",
		},
		en: {
			title: "Pyrux Portfolio",
			description:
				"This very site. Designed and developed by Pyrux to showcase the studio's work with the same quality we deliver to our clients. Framer Motion animations, Spanish and English internationalization, automatic static deployment on Vercel. Two weeks of development.",
			shortDescription:
				"The studio's portfolio: animations, i18n, and static deployment. Two weeks of development.",
		},
	},
	goal_planner: {
		es: {
			title: "Goal Planner",
			description:
				"Aplicación web para gestionar metas personales en un calendario interactivo. Los usuarios crean objetivos, los organizan por semana y hacen seguimiento de su progreso en tiempo real. Ya con sus primeros usuarios activos y creciendo de forma orgánica, sin haber hecho marketing todavía. Construida con Next.js y Supabase. Un mes de desarrollo.",
			shortDescription:
				"App de metas personales con primeros usuarios activos y crecimiento orgánico.",
		},
		en: {
			title: "Goal Planner",
			description:
				"Web application to manage personal goals on an interactive calendar. Users create objectives, organize them by week, and track their progress in real time. Already gaining its first active users and growing organically, without any marketing yet. Built with Next.js and Supabase. One month of development.",
			shortDescription:
				"Personal goals app with first active users and organic growth.",
		},
	},
	job_finder: {
		es: {
			title: "Job Finder",
			description:
				"Aplicación web para buscar y guardar ofertas de trabajo. Permite filtrar por tecnología, modalidad y salario. Incluye sistema de favoritos, notas por postulación y recordatorios de seguimiento.",
			shortDescription:
				"App para buscar, filtrar y hacer seguimiento de ofertas laborales.",
		},
		en: {
			title: "Job Finder",
			description:
				"Web application for searching and saving job offers. Allows filtering by technology, work mode, and salary. Includes a favorites system, notes per application, and follow-up reminders.",
			shortDescription:
				"App for searching, filtering, and tracking job offers.",
		},
	},
	task_api: {
		es: {
			title: "Task API",
			description:
				"API REST para gestión de tareas personales con autenticación JWT, roles de usuario y endpoints para crear, priorizar y archivar tareas. Dockerizada y documentada con Swagger.",
			shortDescription:
				"API REST con autenticación JWT para gestión de tareas.",
		},
		en: {
			title: "Task API",
			description:
				"REST API for personal task management with JWT authentication, user roles, and endpoints to create, prioritize, and archive tasks. Dockerized and documented with Swagger.",
			shortDescription:
				"REST API with JWT authentication for task management.",
		},
	},
	auth_boilerplate: {
		es: {
			title: "Auth Boilerplate",
			description:
				"Boilerplate de autenticación con registro, login, refresh tokens y recuperación de contraseña. Pensado para arrancar proyectos sin repetir la misma lógica de auth cada vez.",
			shortDescription:
				"Boilerplate de autenticación completo con JWT y refresh tokens.",
		},
		en: {
			title: "Auth Boilerplate",
			description:
				"Authentication boilerplate with registration, login, refresh tokens, and password recovery. Designed to start projects without repeating the same auth logic every time.",
			shortDescription:
				"Complete authentication boilerplate with JWT and refresh tokens.",
		},
	},
	gino_tanda: {
		es: {
			title: "Tanda",
			description:
				"Trivia de fútbol en tiempo real: cada penal se define con una pregunta, y el que responde mejor y más rápido lo mete. Se juega desde el navegador, sin instalar nada: un Mundial de 48 selecciones, un torneo del fútbol argentino, salas con amigos o un mano a mano por el ranking. El servidor lleva el reloj, valida cada respuesta y decide el resultado; la cancha, los jugadores y el tiro están hechos en 3D. Más de 50 jugadores y más de 240 pruebas automáticas.",
			shortDescription:
				"Trivia de fútbol multijugador en 3D: el que responde mejor y más rápido mete el penal.",
		},
		en: {
			title: "Tanda",
			description:
				"Real-time football trivia: every penalty is decided by a question, and the best and fastest answer scores it. It runs in the browser with nothing to install: a World Cup with 48 teams, an Argentine league tournament, rooms with friends or ranked one-on-one matches. The server keeps the clock, checks every answer and decides the result; the pitch, the players and the shot are all in 3D. Over 50 players and over 240 automated tests.",
			shortDescription:
				"Multiplayer 3D football trivia: the best and fastest answer scores the penalty.",
		},
	},
	gino_asistente: {
		es: {
			title: "Asistente personal con IA",
			description:
				"Un asistente con inteligencia artificial que trabaja solo, todos los días, y se maneja por Telegram con texto o audios. A las 8 manda el plan del día; revisa tres casillas de mail, borra el phishing y avisa únicamente lo que importa; mueve turnos que se superponen y recuerda lo pendiente. Lo mejor es cómo aprende: cuando se lo corrige, busca qué parte del sistema causó el error, la cambia y agrega una prueba para que no vuelva a pasar. La misma idea sirve para un negocio: responder consultas, ordenar pedidos o avisar lo urgente.",
			shortDescription:
				"Organiza la agenda, ordena el mail y avisa por Telegram solo lo importante.",
		},
		en: {
			title: "Personal AI Assistant",
			description:
				"An AI assistant that works on its own, every day, and is run from Telegram by text or voice. At 8 am it sends the plan for the day; it checks three inboxes, deletes phishing and passes on only what matters; it moves appointments that overlap and remembers what is pending. The best part is how it learns: when corrected, it finds which part of the system caused the mistake, changes it and adds a test so it does not happen again. The same idea works for a business: answering questions, sorting orders or flagging what is urgent.",
			shortDescription:
				"Organizes the calendar, sorts the email and only sends what matters on Telegram.",
		},
	},
	gino_ecommerce_funcional: {
		es: {
			title: "Ecommerce Funcional",
			description:
				"Aplicación desarrollada con React, Vite y Tailwind CSS, con alto nivel de personalización en diseño y funcionalidades. Incluye integración con API, sistema de cuentas y gestión de órdenes, junto con animaciones, modo oscuro y diseño responsive. Código optimizado y escalable, enfocado en usabilidad, experiencia de usuario y mantenimiento eficiente.",
			shortDescription:
				"Ecommerce completo con cuentas, órdenes, modo oscuro y diseño responsive.",
		},
		en: {
			title: "Functional Ecommerce",
			description:
				"Application built with React, Vite, and Tailwind CSS, featuring a high level of customization in design and functionality. Includes API integration, account system, and order management, along with animations, dark mode, and responsive design. Optimized and scalable code focused on usability, user experience, and efficient maintenance.",
			shortDescription:
				"Full ecommerce with accounts, orders, dark mode, and responsive design.",
		},
	},
	gino_busqueda_animes: {
		es: {
			title: "Búsqueda de Animes",
			description:
				"Plataforma web desarrollada en Python con sistema de autenticación, perfiles de usuario y panel administrativo completo. Incluye gestión de contenido mediante CRUD, búsquedas avanzadas, rankings y sección de noticias, con interfaz moderna y responsive. Proyecto orientado a escalabilidad y organización de datos, integrando múltiples módulos y una experiencia de usuario fluida.",
			shortDescription:
				"Plataforma web de animes con auth, CRUD, rankings y panel administrativo.",
		},
		en: {
			title: "Anime Search",
			description:
				"Web platform built in Python with an authentication system, user profiles, and a complete admin panel. Includes content management via CRUD, advanced search, rankings, and a news section, with a modern and responsive interface. Project focused on scalability and data organization, integrating multiple modules and a smooth user experience.",
			shortDescription:
				"Anime web platform with auth, CRUD, rankings, and admin panel.",
		},
	},
	gino_training_camp_2025: {
		es: {
			title: "Training Camp Argentina 2025",
			description:
				"Participación en Training Camp Argentina 2025 enfocado en programación competitiva, con entrenamiento intensivo y resolución de problemas complejos. Profundización en programación dinámica y estructuras de datos avanzadas aplicadas a competencias tipo ICPC. Experiencia orientada al desarrollo lógico y analítico, combinando aprendizaje técnico con trabajo colaborativo.",
			shortDescription:
				"Programación competitiva tipo ICPC: dinámica, estructuras de datos y resolución de problemas.",
		},
		en: {
			title: "Training Camp Argentina 2025",
			description:
				"Participation in Training Camp Argentina 2025 focused on competitive programming, with intensive training and complex problem solving. Deep dive into dynamic programming and advanced data structures applied to ICPC-style competitions. An experience focused on logical and analytical development, combining technical learning with collaborative work.",
			shortDescription:
				"ICPC-style competitive programming: dynamic programming, data structures, and problem solving.",
		},
	},
	gino_landing_moderna: {
		es: {
			title: "Landing Page Moderna",
			description:
				"Página web diseñada para comunicar valor de forma clara y efectiva, con enfoque en conversión y experiencia de usuario. Incluye diseño responsive, secciones estructuradas, animaciones sutiles y tiempos de carga optimizados. Desarrollada con buenas prácticas de frontend, priorizando rendimiento, accesibilidad y escalabilidad.",
			shortDescription:
				"Landing page orientada a conversión con animaciones y diseño responsive.",
		},
		en: {
			title: "Modern Landing Page",
			description:
				"Web page designed to communicate value clearly and effectively, focused on conversion and user experience. Includes responsive design, structured sections, subtle animations, and optimized load times. Developed with frontend best practices, prioritizing performance, accessibility, and scalability.",
			shortDescription:
				"Conversion-focused landing page with animations and responsive design.",
		},
	},
	gino_todo_list: {
		es: {
			title: "Todo List",
			description:
				"Aplicación web para testear loading skeletons, useState de React y búsqueda en tiempo real. Proyecto experimental orientado al aprendizaje de patrones de UI y manejo de estado.",
			shortDescription:
				"App de tareas con loading skeletons, búsqueda en tiempo real y manejo de estado React.",
		},
		en: {
			title: "Todo List",
			description:
				"Web application for testing loading skeletons, React useState, and real-time search. Experimental learning project focused on UI patterns and state management.",
			shortDescription:
				"Task app with loading skeletons, real-time search, and React state management.",
		},
	},
	gino_ecommerce_basico: {
		es: {
			title: "E-Commerce Básico",
			description:
				"Aplicación frontend interactiva desarrollada en JavaScript, orientada a la gestión y visualización de productos. Incluye filtrado por categorías, vista de detalle y carrito funcional, con componentes interconectados y lógica dinámica. Diseño responsive y enfoque en usabilidad, ofreciendo una experiencia fluida en distintos dispositivos.",
			shortDescription:
				"E-commerce en JavaScript con filtros por categoría, detalle de producto y carrito.",
		},
		en: {
			title: "Basic E-Commerce",
			description:
				"Interactive frontend application built in JavaScript, focused on product management and display. Includes category filtering, product detail view, and a functional cart, with interconnected components and dynamic logic. Responsive design with a focus on usability, delivering a smooth experience across devices.",
			shortDescription:
				"JavaScript e-commerce with category filters, product detail, and shopping cart.",
		},
	},
	gino_blog: {
		es: {
			title: "Blog Async",
			description:
				"Blog simple para testear la API de YouTube y patrones de programación asíncrona con async/await. Proyecto de aprendizaje centrado en el consumo de APIs externas y manejo de promesas en JavaScript.",
			shortDescription:
				"Blog para testear la API de YouTube y async/await en JavaScript.",
		},
		en: {
			title: "Async Blog",
			description:
				"Simple blog for testing the YouTube API and asynchronous programming patterns with async/await. A learning project centered on consuming external APIs and handling promises in JavaScript.",
			shortDescription:
				"Blog for testing the YouTube API and async/await patterns in JavaScript.",
		},
	},
	gino_work_in_progress: {
		es: {
			title: "Work in Progress",
			description:
				"Página de trabajo en progreso simple, diseñada mientras se construía el portfolio. Muestra una pantalla de placeholder con animación y mensaje de próximo lanzamiento.",
			shortDescription:
				"Placeholder de portfolio con animación y mensaje de próximo lanzamiento.",
		},
		en: {
			title: "Work in Progress",
			description:
				"Simple work-in-progress page created while building the portfolio. Displays a placeholder screen with an animation and a coming-soon message.",
			shortDescription:
				"Portfolio placeholder with animation and coming-soon message.",
		},
	},
};

// ── Merge interno ─────────────────────────────

function buildProjects(locale: Locale): Project[] {
	return projectsBase.map((base) => ({
		...base,
		...projectsI18n[base.id][locale],
	}));
}

// ── API pública ───────────────────────────────

export function getProjectById(id: string, locale: Locale): Project | undefined {
	return buildProjects(locale).find((p) => p.id === id);
}

export function getFeaturedProjects(locale: Locale): Project[] {
	return buildProjects(locale).filter((p) => p.featured);
}

export function getStudioProjects(locale: Locale): Project[] {
	return buildProjects(locale).filter((p) => p.creatorId === "pyrux");
}

export function getProjectsByCreator(creatorId: string, locale: Locale): Project[] {
	return buildProjects(locale).filter((p) => p.creatorId === creatorId);
}

export function getProjectsByTechnology(techId: string, locale: Locale): Project[] {
	return buildProjects(locale).filter((p) => p.technologies.includes(techId));
}

export function getAllProjects(locale: Locale): Project[] {
	return buildProjects(locale);
}
