import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ShieldCheckIcon, TargetIcon, EyeIcon, Globe2Icon } from "lucide-react";

import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { GlowCard } from "@/components/motion/glow-card";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/reveal";
import { StatsBand } from "@/components/sections/stats-band";
import { CtaBanner } from "@/components/sections/cta-banner";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "About" });
  return buildMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "About" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const values = t.raw("values") as { title: string; body: string }[];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("intro")} />

      <section className="py-16 sm:py-24">
        <div className="container-page space-y-16">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <GlowCard className="h-full p-8">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                  <TargetIcon className="size-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold">{t("missionTitle")}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{t("mission")}</p>
              </GlowCard>
            </Reveal>

            <Reveal delay={0.1}>
              <GlowCard className="h-full p-8">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                  <EyeIcon className="size-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold">{t("visionTitle")}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{t("vision")}</p>
              </GlowCard>
            </Reveal>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">{t("valuesTitle")}</h2>
            <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((v) => (
                <StaggerItem key={v.title}>
                  <GlowCard className="h-full p-6">
                    <ShieldCheckIcon className="size-6 text-primary dark:text-accent" />
                    <h3 className="mt-4 font-display text-lg font-bold">{v.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{v.body}</p>
                  </GlowCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <Reveal>
            <div className="rounded-3xl border bg-secondary/50 p-8 sm:p-10 dark:bg-white/[0.03]">
              <div className="flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                  <Globe2Icon className="size-6" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-xl font-bold sm:text-2xl">
                    {t("samsungTitle")}
                  </h2>
                  <p className="max-w-3xl leading-relaxed text-muted-foreground">{t("samsung")}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand />
      <CtaBanner />

      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("about"), path: "/about" },
        ])}
      />
    </>
  );
}
