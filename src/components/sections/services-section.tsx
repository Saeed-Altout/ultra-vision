import { useTranslations } from "next-intl";
import {
  ClipboardCheckIcon,
  TruckIcon,
  GraduationCapIcon,
  WrenchIcon,
  PackageCheckIcon,
  RefreshCwIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/section-heading";
import { GlowCard } from "@/components/motion/glow-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

type ServiceItem = { icon: string; title: string; body: string };

const iconMap = {
  clipboard: ClipboardCheckIcon,
  truck: TruckIcon,
  graduation: GraduationCapIcon,
  wrench: WrenchIcon,
  package: PackageCheckIcon,
  refresh: RefreshCwIcon,
} as const;

export function ServicesSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useTranslations("ServicesSection");
  const items = t.raw("items") as ServiceItem[];

  return (
    <section className="relative border-y bg-secondary/40 py-20 sm:py-28 dark:bg-white/[0.015]">
      <div className="container-page space-y-12">
        {showHeading && (
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        )}

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? WrenchIcon;
            return (
              <StaggerItem key={item.title}>
                <GlowCard className="h-full p-6">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </GlowCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
