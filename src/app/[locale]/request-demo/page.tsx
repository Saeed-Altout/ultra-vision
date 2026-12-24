import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { DemoForm } from "@/components/forms/demo-form";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/request-demo">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Demo" });
  return buildMetadata({
    locale,
    path: "/request-demo",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function RequestDemoPage({ params }: PageProps<"/[locale]/request-demo">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Demo" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <section className="py-16 sm:py-24">
        <div className="container-page max-w-3xl">
          <DemoForm />
        </div>
      </section>
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("demo"), path: "/request-demo" },
        ])}
      />
    </>
  );
}

