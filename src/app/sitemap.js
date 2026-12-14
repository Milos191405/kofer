import { siteUrl } from "@/data/contact";
import { galleryAlbums } from "@/app/Galerija/galleryData";

export default function sitemap() {
  const staticRoutes = [
    "",
    "/O_koferu",
    "/Paketi",
    "/Galerija",
    "/Kontakt",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const galleryRoutes = galleryAlbums.map((album) => ({
    url: `${siteUrl}/Galerija/${album.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...galleryRoutes];
}
