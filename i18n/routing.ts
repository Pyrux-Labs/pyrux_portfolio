import { defineRouting } from "next-intl/routing";
import { locales, defaultLocale } from "./config";

export const routing = defineRouting({
	locales,
	defaultLocale,
	// Sitio estático: el idioma sale de la URL, nadie lee la cookie NEXT_LOCALE
	localeCookie: false,
});
