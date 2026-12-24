import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

/** Absolute URL for a locale-aware path (`as-needed` prefix: Arabic has no prefix). */
export function localeUrl(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : path;
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${siteConfig.url}${prefix}${clean}` || siteConfig.url;
}

export function buildMetadata({
  locale,
  path = "/",
  title,
  description,
  keywords,
  image,
}: {
  locale: Locale;
  path?: string;
  title?: string;
  description: string;
  keywords?: string;
  image?: string;
}): Metadata {
  const url = localeUrl(locale, path);
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        ar: localeUrl("ar", path),
        en: localeUrl("en", path),
        "x-default": localeUrl("ar", path),
      },
    },
    openGraph: {
      type: "website",
      url,
      title: title ?? undefined,
      description,
      siteName: locale === "ar" ? siteConfig.nameAr : siteConfig.name,
      locale: locale === "ar" ? "ar_SY" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_SY"],
      ...(image ? { images: [{ url: image, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? undefined,
      description,
    },
  };
}
