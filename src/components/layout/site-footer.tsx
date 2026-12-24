"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import {
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ClockIcon,
  SendIcon,
  ExternalLinkIcon,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import { subscribeNewsletter } from "@/app/actions";
import { newsletterSchema } from "@/lib/validations";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { navItems } from "./site-header";

export function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const tForms = useTranslations("Forms");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) {
      toast.error(tForms("errors.email"));
      return;
    }
    setLoading(true);
    const res = await subscribeNewsletter({ email });
    setLoading(false);
    if (res.ok) {
      setEmail("");
      toast.success(tForms("toast.subscribed"));
    } else {
      toast.error(tForms("toast.error"), { description: tForms("toast.errorDesc") });
    }
  }

  const featuredProducts = products.slice(0, 6);
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 border-t bg-card/50 backdrop-blur-sm dark:bg-navy/30">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent dark:via-accent/60"
      />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="space-y-6 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Logo locale={locale} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{t("about")}</p>

            <div className="space-y-2.5 pt-2">
              <p className="text-sm font-semibold">{t("newsletter")}</p>
              <p className="text-xs text-muted-foreground">{t("newsletterDesc")}</p>
              <form onSubmit={onSubscribe} className="flex max-w-sm gap-2">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tForms("emailPh")}
                  aria-label={tForms("email")}
                  required
                />
                <Button
                  type="submit"
                  size="icon"
                  variant="gradient"
                  disabled={loading}
                  aria-label={t("subscribe")}
                >
                  <SendIcon className="rtl-flip size-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-display text-sm font-bold">{t("quickLinks")}</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-primary dark:hover:text-accent"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/request-demo"
                  className="transition-colors hover:text-primary dark:hover:text-accent"
                >
                  {tNav("demo")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Systems */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-sm font-bold">{t("productsTitle")}</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {featuredProducts.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="transition-colors hover:text-primary dark:hover:text-accent"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-display text-sm font-bold">{t("contactTitle")}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-primary dark:hover:text-accent"
                >
                  <PhoneIcon className="size-4 shrink-0 text-primary dark:text-accent" />
                  <span dir="ltr">{siteConfig.contact.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-primary dark:hover:text-accent"
                >
                  <MailIcon className="size-4 shrink-0 text-primary dark:text-accent" />
                  <span dir="ltr">{siteConfig.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-primary dark:text-accent" />
                <span>
                  {locale === "ar" ? siteConfig.contact.addressAr : siteConfig.contact.addressEn}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-primary dark:text-accent" />
                <span>
                  {locale === "ar" ? siteConfig.contact.hoursAr : siteConfig.contact.hoursEn}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.manufacturerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline dark:text-accent"
                >
                  Samsung Healthcare
                  <ExternalLinkIcon className="size-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              © {year} {locale === "ar" ? siteConfig.nameAr : siteConfig.name}. {t("rights")}
            </p>
            <p className="text-[11px] opacity-80">{t("trademark")}</p>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-foreground">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
