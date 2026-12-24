"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRightIcon, ShieldCheckIcon, SparklesIcon, CpuIcon, LayersIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { products } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const EASE = [0.22, 1, 0.36, 1] as const;

const showcaseSlugs = ["hera-z20", "v5", "rs85-prestige", "hm70-evo"] as const;

export function Hero() {
  const t = useTranslations("Hero");
  const tCommon = useTranslations("Common");
  const locale = useLocale() as Locale;

  const showcase = showcaseSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || showcase.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % showcase.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, showcase.length]);

  const current = showcase[activeIdx] ?? showcase[0]!;

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
      {/* Background grid + ambient glow orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid mask-radial opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute start-1/2 -top-32 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary/25 via-accent/25 to-transparent blur-3xl rtl:translate-x-1/2 dark:from-primary/45 dark:via-accent/30"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute end-0 -bottom-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl dark:bg-accent/25"
      />

      <div className="relative container-page">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Copy */}
          <div className="space-y-7 lg:col-span-6 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <Badge variant="glow" className="px-4 py-1.5 text-xs sm:text-sm">
                <SparklesIcon className="size-3.5" />
                {t("badge")}
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
              className="font-display text-4xl leading-[1.12] font-extrabold tracking-tight sm:text-6xl lg:text-[4rem]"
            >
              <span className="block">{t("titleA")}</span>
              <span className="block animate-shimmer text-gradient dark:glow-text">
                {t("titleB")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
              className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {t("subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button asChild size="lg" variant="gradient">
                <Link href="/request-demo">
                  {t("ctaPrimary")}
                  <ArrowUpRightIcon className="rtl-flip" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/products">{t("ctaSecondary")}</Link>
              </Button>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="flex flex-wrap gap-x-6 gap-y-2.5 pt-3 text-xs font-medium text-muted-foreground sm:text-sm"
            >
              {[t("trust1"), t("trust2"), t("trust3")].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <ShieldCheckIcon className="size-4 shrink-0 text-primary dark:text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Real Interactive Samsung Flagship Showcase Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6 xl:col-span-5"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Ambient studio halo */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-primary/25 via-accent/25 to-primary/15 opacity-70 blur-2xl dark:opacity-95"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-b from-white/90 via-secondary/50 to-white/95 p-5 shadow-2xl glow backdrop-blur-xl dark:border-white/15 dark:from-[#0C194A]/95 dark:via-[#081236]/95 dark:to-[#060C26]/95">
                {/* Top bar */}
                <div className="flex items-center justify-between gap-2 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)] dark:bg-accent dark:shadow-[0_0_10px_var(--accent)]" />
                    <span className="font-display text-xs font-bold tracking-[0.16em] text-muted-foreground uppercase dark:text-white/70">
                      SAMSUNG · {current.series} SERIES
                    </span>
                  </div>
                  <Link
                    href={`/products/${current.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary hover:text-primary dark:border-white/15 dark:bg-white/[0.06] dark:text-white dark:hover:border-accent dark:hover:text-accent"
                  >
                    {tCommon("viewDetails")}
                    <ArrowUpRightIcon className="rtl-flip size-3.5" />
                  </Link>
                </div>

                {/* Illuminated studio stage with real Samsung product PNG */}
                <div className="relative flex aspect-[4/3.6] items-center justify-center overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-b from-secondary/70 via-background/80 to-secondary/50 dark:border-white/10 dark:from-[#102363]/70 dark:via-[#09153F]/85 dark:to-[#050B24]">
                  {/* Radial studio spotlight behind the machine */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary/20 via-accent/25 to-transparent blur-3xl dark:from-primary/45 dark:via-accent/35"
                  />
                  {/* Subtle studio floor reflection */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute bottom-4 left-1/2 h-6 w-48 -translate-x-1/2 rounded-full bg-navy/20 blur-xl dark:bg-accent/20"
                  />

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.slug}
                      initial={{ opacity: 0, scale: 0.92, y: 14 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: -10 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="relative z-10 h-full w-full p-4 sm:p-5"
                    >
                      <Image
                        src={current.image}
                        alt={current.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-contain object-center drop-shadow-[0_22px_32px_rgba(10,26,92,0.28)] dark:drop-shadow-[0_22px_40px_rgba(41,182,246,0.32)]"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Floating real technology badge (top-start) */}
                  {current.technologies[0] && (
                    <motion.div
                      key={`tech-${current.slug}`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.12 }}
                      className="absolute start-3 top-3 z-20 flex items-center gap-1.5 rounded-xl glass px-2.5 py-1.5 text-[11px] font-semibold shadow-sm"
                    >
                      <CpuIcon className="size-3.5 text-primary dark:text-accent" />
                      <span dir="ltr">{current.technologies[0]}</span>
                    </motion.div>
                  )}

                  {/* Floating specialty badge (bottom-end) */}
                  {current.applications[0] && (
                    <motion.div
                      key={`app-${current.slug}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.18 }}
                      className="absolute end-3 bottom-3 z-20 flex items-center gap-1.5 rounded-xl glass px-2.5 py-1.5 text-[11px] font-semibold shadow-sm"
                    >
                      <LayersIcon className="size-3.5 text-primary dark:text-accent" />
                      <span>{current.applications[0][locale]}</span>
                    </motion.div>
                  )}
                </div>

                {/* Active model caption */}
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-extrabold tracking-tight">
                      {current.name}
                    </h2>
                    <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
                      {current.tagline[locale]}
                    </p>
                  </div>
                </div>

                {/* Interactive model switcher pills */}
                <div
                  role="tablist"
                  aria-label="Featured Samsung ultrasound systems"
                  className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl bg-secondary/70 p-1 dark:bg-white/[0.04]"
                >
                  {showcase.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    const shortLabel = item.name.replace(/^Samsung\s+/i, "");
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          "relative truncate rounded-lg px-2 py-2 text-[11px] font-bold transition-colors",
                          isActive
                            ? "text-primary-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-model-tab"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-primary shadow-sm dark:bg-accent dark:shadow-[0_0_18px_-4px_var(--glow)]"
                          />
                        )}
                        <span
                          dir="ltr"
                          className={cn("relative z-10", isActive && "dark:text-accent-foreground")}
                        >
                          {shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
