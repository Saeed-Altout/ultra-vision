import { useTranslations } from "next-intl";
import { ArrowUpRightIcon, MessageCircleIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  const t = useTranslations("Cta");

  return (
    <section className="py-12 sm:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-gradient-to-r from-[#0A1A5C] via-[#1A3FD1] to-[#0E7490] px-6 py-14 text-center text-white shadow-2xl glow sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute start-1/2 -top-24 h-72 w-96 -translate-x-1/2 rounded-full bg-accent/35 blur-3xl rtl:translate-x-1/2"
            />
            <div className="relative mx-auto max-w-2xl space-y-6">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                {t("title")}
              </h2>
              <p className="text-base text-white/85 sm:text-lg">{t("subtitle")}</p>
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <Button asChild size="lg" variant="white">
                  <Link href="/request-demo">
                    {t("primary")}
                    <ArrowUpRightIcon className="rtl-flip" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                >
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircleIcon className="size-4" />
                    {t("secondary")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
