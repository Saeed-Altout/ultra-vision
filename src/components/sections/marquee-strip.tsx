import { useTranslations } from "next-intl";
import { Marquee } from "@/components/motion/marquee";

const marqueeItems = [
  "Samsung HERA Z20",
  "Live ViewAssist™",
  "Samsung V5",
  "Crystal Architecture™",
  "Samsung RS85 Prestige",
  "BiometryAssist™",
  "Samsung V8",
  "S-Shearwave Imaging™",
  "Samsung HERA W10 Elite",
  "NerveTrack™",
  "Samsung HM70 EVO",
  "MV-Flow™",
  "Samsung V7",
  "CrystalLive™",
  "Samsung V6",
  "S-Fusion™",
];

export function MarqueeStrip() {
  const t = useTranslations("Marquee");

  return (
    <section
      aria-label={t("label")}
      className="relative border-y bg-card/50 py-5 backdrop-blur-sm dark:bg-white/[0.02]"
    >
      <Marquee duration={42} gap="1.5rem">
        {marqueeItems.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 rounded-full border border-border/80 bg-background/80 px-4 py-2 text-xs font-semibold tracking-wide text-foreground/85 shadow-xs dark:border-white/10 dark:bg-white/[0.03] dark:text-white/85"
          >
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
            <span>{item}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}

