import { useLocale, useTranslations } from "next-intl";
import {
  GemIcon,
  ScanEyeIcon,
  RulerIcon,
  ActivityIcon,
  WavesIcon,
  DropletsIcon,
} from "lucide-react";

import { technologies } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlowCard } from "@/components/motion/glow-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const iconMap = {
  gem: GemIcon,
  "scan-eye": ScanEyeIcon,
  ruler: RulerIcon,
  activity: ActivityIcon,
  waves: WavesIcon,
  droplets: DropletsIcon,
} as const;

export function TechBento({ showHeading = true }: { showHeading?: boolean }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("TechSection");

  return (
    <section className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 mx-auto h-96 max-w-4xl -translate-y-1/2 rounded-full bg-primary/10 blur-3xl dark:bg-accent/15"
      />
      <div className="container-page space-y-12">
        {showHeading && (
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        )}

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, idx) => {
            const Icon = iconMap[tech.icon as keyof typeof iconMap] ?? GemIcon;
            return (
              <StaggerItem key={tech.id} className={idx === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
                <GlowCard className="flex h-full flex-col justify-between p-6 sm:p-7">
                  <div className="space-y-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent dark:shadow-[0_0_24px_-6px_var(--glow)]">
                      <Icon className="size-6" />
                    </div>
                    <h3 dir="ltr" className="font-display text-xl font-bold rtl:text-right">
                      {tech.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {tech.body[locale]}
                    </p>
                  </div>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
