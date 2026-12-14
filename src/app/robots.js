import { siteUrl } from "@/data/contact";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/uskoro"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
