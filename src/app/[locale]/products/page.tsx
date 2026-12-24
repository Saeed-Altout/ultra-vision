import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.products" });
  return buildMetadata({
    locale,
    path: "/products",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ProductsPage({ params }: PageProps<"/[locale]/products">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "ProductsSection" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
      <ProductsShowcase showHeading={false} />
      <div className="container-page pb-8">
        <p className="rounded-xl border bg-muted/50 px-4 py-3 text-center text-xs text-muted-foreground">
          {tCommon("disclaimer")}
        </p>
      </div>
      <CtaBanner />
      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("products"), path: "/products" },
        ])}
      />
    </>
  );
}

