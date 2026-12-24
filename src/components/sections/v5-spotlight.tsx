import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRightIcon, ClockIcon, RulerIcon, SaveIcon, CrosshairIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const icons = [ClockIcon, RulerIcon, SaveIcon, CrosshairIcon];

export function V5Spotlight() {
  const t = useTranslations("Spotlight");
  const points = t.raw("points") as { title: string; body: string }[];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-[#0A1A5C] via-[#122B8E] to-[#1A3FD1] p-6 text-white shadow-2xl glow sm:p-10 lg:p-14">
            {/* Decorative glows */}
            <div
              aria-hidden
              className="pointer-events-none absolute -end-20 -top-20 size-96 rounded-full bg-accent/30 blur-3xl"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-20" />

            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <Badge className="border-white/25 bg-white/15 text-white backdrop-blur">
                  {t("eyebrow")}
                </Badge>

                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                  {t("title")}
                </h2>

                <p className="max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {t("subtitle")}
                </p>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  {points.map((pt, i) => {
                    const Icon = icons[i] ?? ClockIcon;
                    return (
                      <div
                        key={pt.title}
                        className="flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/[0.08] p-4 backdrop-blur-md transition-colors hover:bg-white/[0.12]"
                      >
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent/20 text-accent">
                          <Icon className="size-5" />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-bold text-white">{pt.title}</h3>
                          <p className="mt-0.5 text-xs text-white/75">{pt.body}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button asChild size="lg" variant="white">
                    <Link href="/products/v5">
                      {t("cta")}
                      <ArrowUpRightIcon className="rtl-flip" />
                    </Link>
                  </Button>
                  <span className="text-xs font-medium tracking-wide text-white/75">
                    {t("tagline")}
                  </span>
                </div>
              </div>

              {/* Campaign visual frame */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl backdrop-blur">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                    <Image
                      src="/brand/reference-v5-ad.jpg"
                      alt="Samsung V5 Ultrasound System — Live ViewAssist"
                      fill
                      sizes="(max-width: 1024px) 100vw, 400px"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
