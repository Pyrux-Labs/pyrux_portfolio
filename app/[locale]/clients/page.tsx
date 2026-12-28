import GalleryPage, { galleryMetadata, type GalleryRouteProps } from "@/components/gallery/GalleryPage";

export const generateMetadata = (props: GalleryRouteProps) => galleryMetadata("clients", props);

export default function ClientsPage(props: GalleryRouteProps) {
	return <GalleryPage type="clients" {...props} />;
}
