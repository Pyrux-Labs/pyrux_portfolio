// ═══════════════════════════════════════════════
// TechIcon component — renders technology icons
// ═══════════════════════════════════════════════

import {
	SiReact,
	SiNextdotjs,
	SiTypescript,
	SiJavascript,
	SiTailwindcss,
	SiFramer,
	SiHtml5,
	SiCss3,
	SiVite,
	SiThreedotjs,
	SiNodedotjs,
	SiExpress,
	SiDjango,
	SiPython,
	SiPostgresql,
	SiMongodb,
	SiRedis,
	SiDocker,
	SiGit,
	SiGithub,
	SiLinux,
	SiVercel,
	SiRender,
	SiNginx,
	SiStripe,
	SiFigma,
	SiSupabase,
	SiGoogle,
	SiCloudinary,
	SiClaude,
	SiExpo,
	SiStrapi,
	SiMercadopago,
	SiGithubactions,
	SiCloudflare,
	SiSentry,
	SiVitest,
	SiPwa,
	SiSqlite,
	SiTelegram,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";
import type { IconType } from "react-icons";

// Mapa de nombre de icono a componente
const iconMap: Record<string, IconType> = {
	SiReact,
	SiNextdotjs,
	SiTypescript,
	SiJavascript,
	SiTailwindcss,
	SiFramer,
	SiHtml5,
	SiCss3,
	SiVite,
	SiThreedotjs,
	SiNodedotjs,
	SiExpress,
	SiDjango,
	SiPython,
	SiPostgresql,
	SiMongodb,
	SiRedis,
	SiDocker,
	SiGit,
	SiGithub,
	SiLinux,
	SiVercel,
	SiRender,
	SiNginx,
	SiStripe,
	SiFigma,
	SiSupabase,
	SiGoogle,
	SiCloudinary,
	SiClaude,
	SiExpo,
	SiStrapi,
	SiMercadopago,
	SiGithubactions,
	SiCloudflare,
	SiSentry,
	SiVitest,
	SiPwa,
	SiSqlite,
	SiTelegram,
	TbBrandReactNative,
};

// Colores de marca para cada icono
const iconColors: Record<string, string> = {
	SiReact: "#61DAFB",
	SiNextdotjs: "var(--text-primary)",
	SiTypescript: "#3178C6",
	SiJavascript: "#F7DF1E",
	SiTailwindcss: "#06B6D4",
	SiFramer: "#0055FF",
	SiHtml5: "#E34F26",
	SiCss3: "#1572B6",
	SiVite: "#646CFF",
	SiThreedotjs: "var(--text-primary)",
	SiNodedotjs: "#339933",
	SiExpress: "var(--text-primary)",
	SiDjango: "#44B78B",
	SiPython: "#3776AB",
	SiPostgresql: "#4169E1",
	SiMongodb: "#47A248",
	SiRedis: "#DC382D",
	SiDocker: "#2496ED",
	SiGit: "#F05032",
	SiGithub: "var(--text-primary)",
	SiLinux: "var(--text-primary)",
	SiVercel: "var(--text-primary)",
	SiRender: "#46E3B7",
	SiNginx: "#009639",
	SiStripe: "#635BFF",
	SiFigma: "#F24E1E",
	SiSupabase: "#3ECF8E",
	SiGoogle: "#4285F4",
	SiCloudinary: "#3448C5",
	SiClaude: "#CC785C",
	SiExpo: "var(--text-primary)",
	SiStrapi: "#4945FF",
	SiMercadopago: "#00B1EA",
	SiGithubactions: "#2088FF",
	SiCloudflare: "#F38020",
	SiSentry: "var(--text-primary)",
	SiVitest: "#6E9F18",
	SiPwa: "var(--text-primary)",
	SiSqlite: "#0F80CC",
	SiTelegram: "#26A5E4",
	TbBrandReactNative: "#61DAFB",
};

interface TechIconProps {
	iconName: string;
	size?: number;
	className?: string;
	colored?: boolean;
}

export default function TechIcon({
	iconName,
	size = 20,
	className = "",
	colored = true,
}: TechIconProps) {
	const IconComponent = iconMap[iconName];
	if (!IconComponent) return null;

	return (
		<IconComponent
			size={size}
			className={className}
			style={colored ? { color: iconColors[iconName] } : undefined}
		/>
	);
}
