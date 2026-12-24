import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/shared/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

type Step = { title: string; body: string };

export function ProcessSection() {
  const t = useTranslations("Process");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page space-y-12">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <Stagger className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <StaggerItem
              key={step.title}
              className="relative rounded-2xl border bg-card/75 p-6 backdrop-blur transition-colors hover:border-primary/30 dark:bg-white/[0.03] dark:hover:border-accent/30"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-display text-sm font-extrabold text-white shadow-md dark:shadow-[0_0_20px_-4px_var(--glow)]">
                0{i + 1}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

