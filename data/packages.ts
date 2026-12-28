// ═══════════════════════════════════════════════
// Packages data — service packages and pricing
// ═══════════════════════════════════════════════

import type { MaintenanceItem, ServicePackage } from "../types/pricing.types";
import type { Locale } from "@/i18n/config";

// ── Shared maintenance card sets (by tier) ──────
const growthMaintenanceCards: Record<Locale, MaintenanceItem[]> = {
	es: [
		{
			icon: "Server",
			title: "Hosting y SSL",
			description: "Sitio activo con HTTPS y dominio configurado",
		},
		{
			icon: "SatelliteDish",
			title: "Monitoreo 24/7",
			description: "Detección y resolución de problemas antes de que impacten a tus clientes",
		},
		{
			icon: "HardDrive",
			title: "Backups automáticos",
			description: "Backup de datos de forma mensual",
		},
		{
			icon: "Pencil",
			title: "Cambios menores",
			description: "Actualización de textos e imágenes sin costo adicional",
		},
		{
			icon: "Shield",
			title: "Actualizaciones de seguridad",
			description: "Parches y dependencias actualizados de forma continua",
		},
		{
			icon: "Clock",
			title: "Soporte por canal directo",
			description: "Atención personalizada, respuesta en menos de 48hs",
		},
	],
	en: [
		{
			icon: "Server",
			title: "Hosting & SSL",
			description: "Site live with HTTPS and configured domain",
		},
		{
			icon: "SatelliteDish",
			title: "24/7 Monitoring",
			description: "Issues detected and resolved before they impact your clients",
		},
		{
			icon: "HardDrive",
			title: "Automatic backups",
			description: "Monthly data backup",
		},
		{
			icon: "Pencil",
			title: "Minor updates",
			description: "Text and image updates at no additional cost",
		},
		{
			icon: "Shield",
			title: "Security updates",
			description: "Patches and dependencies continuously maintained",
		},
		{
			icon: "Clock",
			title: "Direct channel support",
			description: "Personalized attention, response within 48 hours",
		},
	],
};

const proMaintenanceCards: Record<Locale, MaintenanceItem[]> = {
	es: [
		{
			icon: "Server",
			title: "Hosting y SSL",
			description: "Sitio activo con HTTPS y dominio configurado",
		},
		{
			icon: "SatelliteDish",
			title: "Monitoreo 24/7",
			description: "Detección y resolución de problemas antes de que impacten a tus clientes",
		},
		{
			icon: "HardDrive",
			title: "Backups automáticos",
			description: "Backup de datos de forma semanal",
		},
		{
			icon: "Pencil",
			title: "Cambios menores",
			description: "Actualización de textos e imágenes sin costo adicional",
		},
		{
			icon: "BarChart2",
			title: "Reporte mensual de analíticas",
			description: "Visitas, métricas clave y comportamiento de usuarios",
		},
		{
			icon: "Wrench",
			title: "Soporte técnico incluido",
			description: "Resolución de incidencias, hasta 2hs/mes incluidas",
		},
	],
	en: [
		{
			icon: "Server",
			title: "Hosting & SSL",
			description: "Site live with HTTPS and configured domain",
		},
		{
			icon: "SatelliteDish",
			title: "24/7 Monitoring",
			description: "Issues detected and resolved before they impact your clients",
		},
		{
			icon: "HardDrive",
			title: "Automatic backups",
			description: "Weekly data backup",
		},
		{
			icon: "Pencil",
			title: "Minor updates",
			description: "Text and image updates at no additional cost",
		},
		{
			icon: "BarChart2",
			title: "Monthly analytics report",
			description: "Visits, key metrics, and user behavior",
		},
		{
			icon: "Wrench",
			title: "Technical support included",
			description: "Incident resolution, up to 2hrs/month included",
		},
	],
};

const businessMaintenanceCards: Record<Locale, MaintenanceItem[]> = {
	es: [
		{
			icon: "Server",
			title: "Hosting de alta disponibilidad",
			description: "Infraestructura robusta con HTTPS activo y uptime garantizado",
		},
		{
			icon: "SatelliteDish",
			title: "Monitoreo 24/7",
			description: "Detección y resolución de problemas antes de que impacten a tus clientes",
		},
		{
			icon: "HardDrive",
			title: "Backups automáticos",
			description: "Backup de datos de forma semanal con retención extendida",
		},
		{
			icon: "RefreshCw",
			title: "Actualizaciones y mejoras continuas",
			description: "Nuevas secciones, ajustes funcionales y optimizaciones sin costo adicional",
		},
		{
			icon: "BarChart2",
			title: "Reporte mensual avanzado",
			description: "Métricas de conversión, comportamiento de usuarios y análisis de rendimiento",
		},
		{
			icon: "HeadphonesIcon",
			title: "Soporte prioritario",
			description: "Canal dedicado, respuesta garantizada en menos de 24hs, hasta 4hs/mes incluidas",
		},
	],
	en: [
		{
			icon: "Server",
			title: "High-availability hosting",
			description: "Robust infrastructure with active HTTPS and guaranteed uptime",
		},
		{
			icon: "SatelliteDish",
			title: "24/7 Monitoring",
			description: "Issues detected and resolved before they impact your clients",
		},
		{
			icon: "HardDrive",
			title: "Automatic backups",
			description: "Weekly data backup with extended retention",
		},
		{
			icon: "RefreshCw",
			title: "Continuous updates and improvements",
			description: "New sections, functional adjustments, and optimizations at no extra cost",
		},
		{
			icon: "BarChart2",
			title: "Advanced monthly report",
			description: "Conversion metrics, user behavior, and performance analysis",
		},
		{
			icon: "HeadphonesIcon",
			title: "Priority support",
			description: "Dedicated channel, guaranteed response within 24 hours, up to 4hrs/month included",
		},
	],
};

// ── Packages ────────────────────────────────────
export const packages: Record<Locale, ServicePackage[]> = {
	es: [
		// ── Estándar ────────────────────────────────
		{
			number: "01",
			name: "Growth",
			price: "US$ 18/mes",
			deliveryTime: "2 semanas",
			popular: false,
			category: "estandar",
			planColor: "growth",
			features: [
				{ text: "Sitio web de hasta 3 páginas", included: true },
				{ text: "Diseño responsive para todos los dispositivos", included: true },
				{ text: "Formulario de contacto integrado", included: true },
				{ text: "Optimización SEO para posicionamiento en Google", included: true },
				{ text: "Google Analytics configurado", included: true },
				{ text: "Certificado SSL incluido", included: true },
				{ text: "Integración con redes sociales", included: true },
				{ text: "Botón de WhatsApp para contacto directo", included: true },
				{ text: "Revisiones ilimitadas hasta el lanzamiento", included: true },
			],
			maintenanceCards: growthMaintenanceCards.es,
		},
		{
			number: "02",
			name: "Pro",
			price: "US$ 36/mes",
			deliveryTime: "3-4 semanas",
			popular: false,
			category: "estandar",
			planColor: "pro",
			features: [
				{ text: "Todo Growth incluido", included: true },
				{ text: "Panel de administración de contenido (CMS)", included: true },
				{ text: "Sección de noticias o blog", included: true },
				{ text: "Optimización de performance y tiempos de carga", included: true },
				{ text: "2 rondas de revisión post-entrega", included: true },
				{ text: "Reporte mensual de tráfico y analíticas", included: true },
				{ text: "Soporte técnico hasta 2hs/mes", included: true },
			],
			maintenanceCards: proMaintenanceCards.es,
		},
		{
			number: "03",
			name: "Business",
			price: "US$ 66/mes",
			deliveryTime: "4+ semanas",
			popular: false,
			category: "estandar",
			planColor: "business",
			features: [
				{ text: "Todo Pro incluido", included: true },
				{ text: "Páginas ilimitadas", included: true },
				{ text: "Funcionalidades a medida: reservas, cotizador y más", included: true },
				{ text: "Animaciones y diseño premium", included: true },
				{ text: "Soporte multi-idioma", included: true },
				{ text: "Integración con plataformas y servicios de terceros", included: true },
				{ text: "Capacitación para la gestión autónoma del sitio", included: true },
				{ text: "Soporte prioritario con respuesta en menos de 24hs", included: true },
				{ text: "3 rondas de revisión post-entrega", included: true },
			],
			maintenanceCards: businessMaintenanceCards.es,
		},

		// ── E-Commerce ──────────────────────────────
		{
			number: "01",
			name: "E-Commerce Básico",
			price: "US$ 51/mes",
			deliveryTime: "4 semanas",
			popular: false,
			category: "ecommerce",
			planColor: "growth",
			features: [
				{ text: "Catálogo de productos con fotos y descripciones", included: true },
				{ text: "Carrito de compras y proceso de checkout", included: true },
				{ text: "Pagos con tarjeta, transferencia y efectivo", included: true },
				{ text: "Panel de gestión de pedidos", included: true },
				{ text: "Configuración de costos y zonas de envío", included: true },
				{ text: "Integración con Mercado Pago", included: true },
				{ text: "Botón de WhatsApp para consultas de clientes", included: true },
			],
			maintenanceCards: proMaintenanceCards.es,
		},
		{
			number: "02",
			name: "E-Commerce Pro",
			price: "US$ 97/mes",
			deliveryTime: "6-8 semanas",
			popular: false,
			category: "ecommerce",
			planColor: "pro",
			features: [
				{ text: "Todo E-Commerce Básico incluido", included: true },
				{ text: "Control de stock en tiempo real", included: true },
				{ text: "Múltiples pasarelas de pago", included: true },
				{ text: "Gestión de clientes y base de datos", included: true },
				{ text: "Arquitectura preparada para escalar sin límites", included: true },
				{ text: "Seguimiento de envíos (Mercado Pago, Correo Arg., Andreani)", included: true },
				{ text: "Infraestructura para miles de visitas simultáneas", included: true },
				{ text: "Seguridad avanzada", included: true },
			],
			maintenanceCards: businessMaintenanceCards.es,
		},
		{
			number: "03",
			name: "E-Commerce Enterprise",
			price: "Consultar",
			deliveryTime: "A convenir",
			popular: false,
			category: "ecommerce",
			planColor: "business",
			features: [
				{ text: "Todo E-Commerce Pro incluido", included: true },
				{ text: "Gestión de múltiples tiendas o idiomas", included: true },
				{ text: "Integración con sistema de facturación", included: true },
				{ text: "Panel de analíticas avanzado", included: true },
				{ text: "Aplicación móvil instalable (PWA)", included: true },
				{ text: "SLA con tiempo de respuesta garantizado", included: true },
				{ text: "Catálogo de más de 10.000 productos", included: true },
				{ text: "Soporte dedicado", included: true },
			],
			maintenanceCards: businessMaintenanceCards.es,
		},

		// ── Personalizado ────────────────────────────
		{
			number: "01",
			name: "Personalizado",
			price: "Consultar",
			deliveryTime: "Lo definimos juntos",
			popular: false,
			category: "personalizado",
			planColor: "custom",
			features: [
				{ text: "Sistemas web a medida", included: true },
				{ text: "Chatbots e integraciones con inteligencia artificial", included: true },
				{ text: "Aplicaciones web de alta complejidad", included: true },
				{ text: "Integraciones con plataformas y APIs externas", included: true },
				{ text: "Automatización de procesos de negocio", included: true },
				{ text: "Consultoría y arquitectura técnica", included: true },
				{ text: "Alcance, precio y plazos definidos en conjunto", included: true },
			],
			maintenanceCards: [],
		},
	],
	en: [
		// ── Standard ────────────────────────────────
		{
			number: "01",
			name: "Growth",
			price: "US$18/mo",
			deliveryTime: "2 weeks",
			popular: false,
			category: "estandar",
			planColor: "growth",
			features: [
				{ text: "Website of up to 3 pages", included: true },
				{ text: "Responsive design for all devices", included: true },
				{ text: "Integrated contact form", included: true },
				{ text: "SEO optimization for Google ranking", included: true },
				{ text: "Google Analytics configured", included: true },
				{ text: "SSL certificate included", included: true },
				{ text: "Social media integration", included: true },
				{ text: "WhatsApp button for direct contact", included: true },
				{ text: "Unlimited revisions until launch", included: true },
			],
			maintenanceCards: growthMaintenanceCards.en,
		},
		{
			number: "02",
			name: "Pro",
			price: "US$36/mo",
			deliveryTime: "3-4 weeks",
			popular: false,
			category: "estandar",
			planColor: "pro",
			features: [
				{ text: "Everything in Growth included", included: true },
				{ text: "Content management panel (CMS)", included: true },
				{ text: "News or blog section", included: true },
				{ text: "Performance and load time optimization", included: true },
				{ text: "2 post-delivery revision rounds", included: true },
				{ text: "Monthly traffic and analytics report", included: true },
				{ text: "Technical support up to 2hrs/month", included: true },
			],
			maintenanceCards: proMaintenanceCards.en,
		},
		{
			number: "03",
			name: "Business",
			price: "US$66/mo",
			deliveryTime: "4+ weeks",
			popular: false,
			category: "estandar",
			planColor: "business",
			features: [
				{ text: "Everything in Pro included", included: true },
				{ text: "Unlimited pages", included: true },
				{ text: "Custom features: bookings, quote builder, and more", included: true },
				{ text: "Premium animations and design", included: true },
				{ text: "Multi-language support", included: true },
				{ text: "Integration with third-party platforms and services", included: true },
				{ text: "Training for autonomous site management", included: true },
				{ text: "Priority support with response within 24 hours", included: true },
				{ text: "3 post-delivery revision rounds", included: true },
			],
			maintenanceCards: businessMaintenanceCards.en,
		},

		// ── E-Commerce ──────────────────────────────
		{
			number: "01",
			name: "Basic E-Commerce",
			price: "US$51/mo",
			deliveryTime: "4 weeks",
			popular: false,
			category: "ecommerce",
			planColor: "growth",
			features: [
				{ text: "Product catalog with photos and descriptions", included: true },
				{ text: "Shopping cart and checkout process", included: true },
				{ text: "Card, bank transfer, and cash payment options", included: true },
				{ text: "Order management panel", included: true },
				{ text: "Shipping costs and zones configured", included: true },
				{ text: "Mercado Pago integration", included: true },
				{ text: "WhatsApp button for customer inquiries", included: true },
			],
			maintenanceCards: proMaintenanceCards.en,
		},
		{
			number: "02",
			name: "E-Commerce Pro",
			price: "US$97/mo",
			deliveryTime: "6-8 weeks",
			popular: false,
			category: "ecommerce",
			planColor: "pro",
			features: [
				{ text: "Everything in Basic E-Commerce included", included: true },
				{ text: "Real-time stock control", included: true },
				{ text: "Multiple payment gateways", included: true },
				{ text: "Customer management and database", included: true },
				{ text: "Architecture built to scale without limits", included: true },
				{ text: "Shipment tracking (Mercado Pago, Argentine Post, Andreani)", included: true },
				{ text: "Infrastructure for thousands of simultaneous visits", included: true },
				{ text: "Advanced security", included: true },
			],
			maintenanceCards: businessMaintenanceCards.en,
		},
		{
			number: "03",
			name: "E-Commerce Enterprise",
			price: "Contact us",
			deliveryTime: "To be agreed",
			popular: false,
			category: "ecommerce",
			planColor: "business",
			features: [
				{ text: "Everything in E-Commerce Pro included", included: true },
				{ text: "Multi-store or multi-language management", included: true },
				{ text: "Billing system integration", included: true },
				{ text: "Advanced analytics dashboard", included: true },
				{ text: "Installable mobile app (PWA)", included: true },
				{ text: "SLA with guaranteed response time", included: true },
				{ text: "Catalog of over 10,000 products", included: true },
				{ text: "Dedicated support", included: true },
			],
			maintenanceCards: businessMaintenanceCards.en,
		},

		// ── Custom ────────────────────────────────
		{
			number: "01",
			name: "Custom",
			price: "Contact us",
			deliveryTime: "We define it together",
			popular: false,
			category: "personalizado",
			planColor: "custom",
			features: [
				{ text: "Custom-built web systems", included: true },
				{ text: "Chatbots and AI integrations", included: true },
				{ text: "High-complexity web applications", included: true },
				{ text: "Integration with external platforms and APIs", included: true },
				{ text: "Business process automation", included: true },
				{ text: "Technical consulting and architecture", included: true },
				{ text: "Scope, price, and timeline defined together", included: true },
			],
			maintenanceCards: [],
		},
	],
};
