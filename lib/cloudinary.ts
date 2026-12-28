const CLOUD = "dj95v7mro";
const BASE = `https://res.cloudinary.com/${CLOUD}/image/upload`;

/** Las de public/ tienen su versión chica al lado: x.webp → x-sm.webp */
export function cdnThumb(publicId: string): string {
	if (publicId.startsWith("/")) return publicId.replace(/\.webp$/, "-sm.webp");
	return `${BASE}/q_40,w_600,f_webp/${publicId}`;
}

export function cdnPortrait(publicId: string): string {
	if (publicId.startsWith("/")) return publicId;
	return `${BASE}/q_auto,w_320,h_320,c_fill,g_face,f_webp/${publicId}`;
}

/** Imagen para compartir (WhatsApp, LinkedIn): 1200×630, centrada en la cara */
export function cdnShare(publicId: string): string {
	return `${BASE}/q_auto,w_1200,h_630,c_fill,g_face,f_jpg/${publicId}`;
}

export function cdnAvatar(publicId: string): string {
	if (publicId.startsWith("/")) return publicId;
	return `${BASE}/q_auto,w_128,f_webp/${publicId}`;
}

export function cdnFull(publicId: string): string {
	if (publicId.startsWith("/")) return publicId;
	return `${BASE}/q_auto,f_auto/${publicId}`;
}
