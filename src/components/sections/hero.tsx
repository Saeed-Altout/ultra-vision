"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  ShieldCheckIcon,
  SparklesIcon,
  ActivityIcon,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const t = useTranslations("Hero");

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
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="space-y-7 lg:col-span-7">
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

          {/* Interactive Ultrasound Live ViewAssist Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Outer dark-mode glow halo */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-primary/35 via-accent/30 to-primary/20 opacity-60 blur-2xl dark:opacity-90"
              />

              <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-b from-[#0A1A5C] via-[#0B174A] to-[#070E2E] p-5 text-white shadow-2xl glow">
                {/* Top HUD bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-white/90">
                      {t("screenLabel")}
                    </span>
                  </div>
                  <span className="rounded-full border border-accent/40 bg-accent/15 px-2.5 py-0.5 text-[11px] font-medium text-accent">
                    {t("scanning")}
                  </span>
                </div>

                {/* Live animated ultrasound sector SVG */}
                <div className="relative my-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#050A22]">
                  <svg viewBox="0 0 360 270" className="h-full w-full" aria-hidden>
                    <defs>
                      <radialGradient id="hero-sector" cx="0.5" cy="0.08" r="0.88">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
                        <stop offset="50%" stopColor="#1A3FD1" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#050A22" stopOpacity="0.02" />
                      </radialGradient>
                      <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                        <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Depth rings */}
                    {[65, 115, 165, 215].map((r) => (
                      <circle
                        key={r}
                        cx="180"
                        cy="24"
                        r={r}
                        fill="none"
                        stroke="white"
                        strokeOpacity="0.07"
                        strokeDasharray="4 4"
                      />
                    ))}

                    {/* Ultrasound cone */}
                    <path d="M180 24 L42 232 A245 245 0 0 0 318 232 Z" fill="url(#hero-sector)" />

                    {/* Anatomical reference oval (TTP Guide Line) */}
                    <ellipse
                      cx="180"
                      cy="148"
                      rx="66"
                      ry="50"
                      fill="#0E1D56"
                      fillOpacity="0.5"
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                      strokeDasharray="6 4"
                    />
                    <line
                      x1="120"
                      y1="148"
                      x2="240"
                      y2="148"
                      stroke="#38BDF8"
                      strokeOpacity="0.6"
                      strokeWidth="1"
                    />
                    <ellipse
                      cx="180"
                      cy="148"
                      rx="26"
                      ry="16"
                      fill="none"
                      stroke="#7DD3FC"
                      strokeOpacity="0.7"
                      strokeWidth="1.2"
                    />

                    {/* Crosshair calipers */}
                    <circle cx="114" cy="148" r="3.5" fill="#38BDF8" />
                    <circle cx="246" cy="148" r="3.5" fill="#38BDF8" />
                    <circle cx="180" cy="98" r="3.5" fill="#38BDF8" />
                    <circle cx="180" cy="198" r="3.5" fill="#38BDF8" />

                    {/* Animated scan beam */}
                    <g className="origin-[180px_24px] animate-scan">
                      <polygon points="180,24 166,245 194,245" fill="url(#sweep)" opacity="0.32" />
                      <line x1="180" y1="24" x2="180" y2="245" stroke="#38BDF8" strokeWidth="1.5" />
                    </g>
                  </svg>

                  {/* Floating AI detection chip */}
                  <div className="absolute start-3 bottom-3 flex animate-float items-center gap-2 rounded-xl border border-accent/40 bg-[#07113A]/90 px-3 py-2 text-xs backdrop-blur-md">
                    <CheckCircle2Icon className="size-4 text-accent" />
                    <span className="font-semibold text-white">{t("detected")}</span>
                  </div>

                  {/* Depth scale */}
                  <div
                    dir="ltr"
                    className="absolute end-3 top-3 flex flex-col items-end gap-1 font-mono text-[10px] text-white/55"
                  >
                    <span>MI 0.8</span>
                    <span>TIS 0.2</span>
                    <span>FR 48Hz</span>
                  </div>
                </div>

                {/* Bottom anatomy checklist (inspired by the V5 ad Guide Line card) */}
                <div dir="ltr" className="grid grid-cols-2 gap-2 text-[11px]">
                  {["Cavum septum pellucidum", "Thalami", "Sylvian fissure", "No cerebellum"].map(
                    (label) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-white/85"
                      >
                        <ActivityIcon className="size-3.5 shrink-0 text-accent" />
                        <span className="truncate">{label}</span>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
