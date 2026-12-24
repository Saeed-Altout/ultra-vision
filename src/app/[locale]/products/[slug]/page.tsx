import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2Icon, ExternalLinkIcon, SparklesIcon } from "lucide-react";

import { routing, type Locale } from "@/i18n/routing";
import { categories, getProduct, products } from "@/data/products";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/motion/glow-card";
import { Reveal } from "@/components/motion/reveal";
import { ProductVisual } from "@/components/shared/product-visual";
import { ProductCard } from "@/components/shared/product-card";
import { ProductActions } from "@/components/shared/product-actions";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd, productLd } from "@/components/seo/json-ld";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/products/[slug]">): Promise<Metadata> {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    locale,
    path: `/products/${product.slug}`,
    title: product.name,
    description: product.summary[locale],
  });
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = (await params) as { locale: Locale; slug: string };
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "ProductPage" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const category = categories.find((c) => c.id === product.category);
  const related = products
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden border-b pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid mask-fade-y opacity-60"
        />
        <div className="relative container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="glow">
                  {t("series")} {product.series}
                </Badge>
                {category && <Badge variant="secondary">{category.label[locale]}</Badge>}
                {product.isNew && <Badge variant="accent">{tCommon("new")}</Badge>}
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl dark:glow-text">
                {product.name}
              </h1>

              <p className="text-lg font-medium text-primary dark:text-accent">
                {product.tagline[locale]}
              </p>

              <p className="leading-relaxed text-muted-foreground">{product.summary[locale]}</p>

              <ProductActions slug={product.slug} name={product.name} />

              <a
                href={siteConfig.manufacturerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-2 text-xs font-medium text-muted-foreground hover:text-primary dark:hover:text-accent"
              >
                {t("official")}
                <ExternalLinkIcon className="size-3.5" />
              </a>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <ProductVisual product={product} size="hero" className="shadow-2xl glow" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 sm:py-24">
        <div className="container-page space-y-12">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("highlights")}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <GlowCard key={h.title.en} className="p-5">
                    <h3 className="font-display text-base font-bold">{h.title[locale]}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {h.body[locale]}
                    </p>
                  </GlowCard>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border bg-card/80 p-6">
                <h2 className="font-display text-lg font-bold">{t("applications")}</h2>
                <ul className="mt-4 space-y-2.5">
                  {product.applications.map((app) => (
                    <li key={app.en} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2Icon className="size-4 shrink-0 text-primary dark:text-accent" />
                      <span>{app[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border bg-card/80 p-6">
                <h2 className="font-display text-lg font-bold">{t("technologies")}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.technologies.map((tech) => (
                    <Badge key={tech} variant="glow">
                      <SparklesIcon className="size-3" />
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="rounded-xl border bg-muted/50 px-4 py-3 text-center text-xs text-muted-foreground">
            {tCommon("disclaimer")}
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t py-16 sm:py-20">
          <div className="container-page space-y-8">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("related")}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />

      <JsonLd
        data={[
          productLd(product, locale),
          breadcrumbLd(locale, [
            { name: tNav("home"), path: "/" },
            { name: tNav("products"), path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
        ]}
      />
    </>
  );
}
