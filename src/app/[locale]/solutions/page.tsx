import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { SpecialtiesSection } from "@/components/sections/specialties-section";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/solutions">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.solutions" });
  return buildMetadata({
    locale,
    path: "/solutions",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function SolutionsPage({ params }: PageProps<"/[locale]/solutions">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Specialties" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <SpecialtiesSection showHeading={false} />
      <CtaBanner />
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("solutions"), path: "/solutions" },
        ])}
      />
    </>
  );
}

