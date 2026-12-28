import GalleryPage, { galleryMetadata, type GalleryRouteProps } from "@/components/gallery/GalleryPage";

export const generateMetadata = (props: GalleryRouteProps) => galleryMetadata("projects", props);

export default function ProjectsPage(props: GalleryRouteProps) {
	return <GalleryPage type="projects" {...props} />;
}
