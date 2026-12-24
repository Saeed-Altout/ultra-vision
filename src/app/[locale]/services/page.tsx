import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ServicesSection } from "@/components/sections/services-section";
import { ProcessSection } from "@/components/sections/process-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.services" });
  return buildMetadata({
    locale,
    path: "/services",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ServicesSection" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <ServicesSection showHeading={false} />
      <ProcessSection />
      <CtaBanner />
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("services"), path: "/services" },
        ])}
      />
    </>
  );
}

