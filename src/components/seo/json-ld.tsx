import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";
import type { Product } from "@/data/products";
import { localeUrl } from "@/lib/seo";

/** Renders a JSON-LD <script>. Content is server-generated, never user input. */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationLd(locale: Locale) {
  const c = siteConfig.contact;
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "MedicalBusiness"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.nameAr,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    image: `${siteConfig.url}/opengraph-image`,
    description:
      locale === "ar"
        ? "الوكيل المعتمد لأجهزة الموجات فوق الصوتية من سامسونج للرعاية الصحية في سوريا."
        : "Authorized distributor of Samsung Healthcare ultrasound systems in Syria.",
    email: c.email,
    telephone: c.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: c.city,
      addressCountry: siteConfig.country.code,
      streetAddress: locale === "ar" ? c.addressAr : c.addressEn,
    },
    geo: { "@type": "GeoCoordinates", ...c.geo },
    areaServed: { "@type": "Country", name: "Syria" },
    knowsAbout: [
      "Diagnostic ultrasound",
      "Samsung Medison",
      "Obstetric ultrasound",
      "Radiology ultrasound",
      "Point-of-care ultrasound",
    ],
    brand: { "@type": "Brand", name: "Samsung Healthcare" },
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.social.linkedin],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: c.phone,
        contactType: "sales",
        areaServed: "SY",
        availableLanguage: ["Arabic", "English"],
      },
      {
        "@type": "ContactPoint",
        email: c.serviceEmail,
        contactType: "technical support",
        areaServed: "SY",
        availableLanguage: ["Arabic", "English"],
      },
    ],
  };
}

export function websiteLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: localeUrl(locale),
    name: locale === "ar" ? siteConfig.nameAr : siteConfig.name,
    inLanguage: locale,
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function productLd(product: Product, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary[locale],
    brand: { "@type": "Brand", name: "Samsung" },
    manufacturer: { "@type": "Organization", name: "Samsung Medison" },
    category: "Diagnostic ultrasound system",
    url: localeUrl(locale, `/products/${product.slug}`),
    image: `${siteConfig.url}/products/${product.slug}/opengraph-image`,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      seller: { "@id": `${siteConfig.url}/#organization` },
      areaServed: "SY",
      priceSpecification: { "@type": "PriceSpecification", priceCurrency: "USD" },
      url: localeUrl(locale, "/request-demo"),
    },
    additionalProperty: product.technologies.map((t) => ({
      "@type": "PropertyValue",
      name: "Technology",
      value: t,
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbLd(locale: Locale, crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: localeUrl(locale, c.path),
    })),
  };
}
