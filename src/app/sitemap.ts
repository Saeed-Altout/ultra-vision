import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { localeUrl } from "@/lib/seo";

const staticRoutes = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "/technology", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/solutions", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/services", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/request-demo", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: localeUrl("ar", route.path),
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: {
      languages: {
        ar: localeUrl("ar", route.path),
        en: localeUrl("en", route.path),
      },
    },
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((product) => {
    const path = `/products/${product.slug}`;
    return {
      url: localeUrl("ar", path),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: {
        languages: {
          ar: localeUrl("ar", path),
          en: localeUrl("en", path),
        },
      },
    };
  });

  return [...staticEntries, ...productEntries];
}

