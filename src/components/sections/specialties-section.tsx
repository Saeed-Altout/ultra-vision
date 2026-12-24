import { useTranslations } from "next-intl";
import {
  BabyIcon,
  ScanIcon,
  HeartPulseIcon,
  BoneIcon,
  StethoscopeIcon,
  AmbulanceIcon,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { SectionHeading } from "@/components/shared/section-heading";
import { GlowCard } from "@/components/motion/glow-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

type SpecialtyItem = { id: string; title: string; body: string; models: string };

const iconMap = {
  "womens-health": BabyIcon,
  radiology: ScanIcon,
  cardio: HeartPulseIcon,
  msk: BoneIcon,
  urology: StethoscopeIcon,
  poc: AmbulanceIcon,
} as const;

export function SpecialtiesSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useTranslations("Specialties");
  const items = t.raw("items") as SpecialtyItem[];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page space-y-12">
        {showHeading && (
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        )}

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const Icon = iconMap[item.id as keyof typeof iconMap] ?? StethoscopeIcon;
            return (
              <StaggerItem key={item.id}>
                <GlowCard className="flex h-full flex-col justify-between p-6">
                  <div className="space-y-3.5">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                  <div className="mt-5 border-t pt-3.5">
                    <Link
                      href="/products"
                      dir="ltr"
                      className="inline-block text-xs font-semibold text-primary hover:underline dark:text-accent"
                    >
                      {item.models}
                    </Link>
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
