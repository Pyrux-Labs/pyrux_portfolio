import type { Company } from "@/types";
import { cdnFull } from "@/lib/cloudinary";

/** Logo (uno por tema, si tiene los dos) o foto del cliente. */
export function companyImages({ logo, logoDark, photo }: Company): { src: string; className: string }[] {
	if (photo) return [{ src: cdnFull(photo), className: "w-full h-full object-cover" }];
	if (!logo) return [];
	if (!logoDark) return [{ src: cdnFull(logo), className: "w-full h-full object-contain" }];
	return [
		{ src: cdnFull(logo), className: "logo-for-light w-full h-full object-contain" },
		{ src: cdnFull(logoDark), className: "logo-for-dark w-full h-full object-contain" },
	];
}
