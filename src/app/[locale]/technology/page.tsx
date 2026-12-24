import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { TechBento } from "@/components/sections/tech-bento";
import { V5Spotlight } from "@/components/sections/v5-spotlight";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/technology">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.technology" });
  return buildMetadata({
    locale,
    path: "/technology",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function TechnologyPage({ params }: PageProps<"/[locale]/technology">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "TechSection" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <TechBento showHeading={false} />
      <V5Spotlight />
      <CtaBanner />
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("technology"), path: "/technology" },
        ])}
      />
    </>
  );
}

