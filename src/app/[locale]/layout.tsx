import type { Metadata, Viewport } from "next";
import { Cairo, Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "../globals.css";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { FloatingActions } from "@/components/layout/floating-actions";
import { JsonLd, organizationLd, websiteLd } from "@/components/seo/json-ld";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f7fd" },
    { media: "(prefers-color-scheme: dark)", color: "#070d2b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "Metadata" });
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: t("title"), template: t("titleTemplate") },
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "Medical equipment",
    formatDetection: { telephone: true, email: true, address: true },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    other: {
      "geo.region": "SY-DI",
      "geo.placename": siteConfig.contact.city,
      "geo.position": `${siteConfig.contact.geo.latitude};${siteConfig.contact.geo.longitude}`,
      ICBM: `${siteConfig.contact.geo.latitude}, ${siteConfig.contact.geo.longitude}`,
    },
    ...buildMetadata({
      locale,
      title: t("title"),
      description: t("description"),
      keywords: t("keywords"),
    }),
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const dir = locale === "ar" ? "rtl" : "ltr";
  const t = await getTranslations({ locale, namespace: "Nav" });

  const fontVars = {
    "--font-body": locale === "ar" ? "var(--font-cairo)" : "var(--font-poppins), var(--font-cairo)",
    "--font-heading":
      locale === "ar" ? "var(--font-cairo)" : "var(--font-poppins), var(--font-cairo)",
  } as React.CSSProperties;

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${cairo.variable} ${poppins.variable}`}
      style={fontVars}
    >
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          {t("skip")}
        </a>
        <NextIntlClientProvider>
          <Providers dir={dir}>
            <ScrollProgress />
            <SiteHeader />
            <main id="main" className="relative">
              {children}
            </main>
            <SiteFooter />
            <FloatingActions />
          </Providers>
        </NextIntlClientProvider>
        <JsonLd data={[organizationLd(locale), websiteLd(locale)]} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
