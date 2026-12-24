import { useTranslations } from "next-intl";
import { CountUp } from "@/components/motion/count-up";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

type StatItem = { value: number; suffix: string; label: string };

export function StatsBand() {
  const t = useTranslations("Stats");
  const items = t.raw("items") as StatItem[];

  return (
    <section aria-label={t("title")} className="py-16 sm:py-20">
      <div className="container-page">
        <Stagger className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {items.map((item) => (
            <StaggerItem
              key={item.label}
              className="rounded-2xl border bg-card/70 p-6 text-center backdrop-blur transition-colors hover:border-primary/30 dark:bg-white/[0.03] dark:hover:border-accent/30 dark:hover:shadow-[0_0_35px_-12px_var(--glow)]"
            >
              <div className="text-gradient font-display text-3xl font-extrabold sm:text-4xl dark:glow-text">
                <CountUp to={item.value} suffix={item.suffix} />
              </div>
              <p className="mt-2 text-xs font-medium text-muted-foreground sm:text-sm">
                {item.label}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

