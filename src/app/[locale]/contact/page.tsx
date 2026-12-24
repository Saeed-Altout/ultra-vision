import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  MessageCircleIcon,
  ExternalLinkIcon,
} from "lucide-react";

import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { GlowCard } from "@/components/motion/glow-card";
import { JsonLd, breadcrumbLd } from "@/components/seo/json-ld";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Contact" });
  return buildMetadata({
    locale,
    path: "/contact",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Contact" });
  const tNav = await getTranslations({ locale, namespace: "Nav" });
  const c = siteConfig.contact;

  const cards = [
    { icon: PhoneIcon, label: t("phone"), value: c.phone, href: c.phoneHref, dir: "ltr" as const },
    {
      icon: MessageCircleIcon,
      label: t("whatsapp"),
      value: c.whatsapp,
      href: c.whatsappHref,
      dir: "ltr" as const,
      external: true,
    },
    {
      icon: MailIcon,
      label: t("email"),
      value: c.email,
      href: `mailto:${c.email}`,
      dir: "ltr" as const,
    },
    {
      icon: MapPinIcon,
      label: t("address"),
      value: locale === "ar" ? c.addressAr : c.addressEn,
      href: c.mapUrl,
      external: true,
    },
    {
      icon: ClockIcon,
      label: t("hours"),
      value: locale === "ar" ? c.hoursAr : c.hoursEn,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <section className="py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {cards.map((item) => {
              const Icon = item.icon;
              return (
                <GlowCard key={item.label} className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-accent/15 dark:text-accent">
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          dir={item.dir}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="mt-1 inline-flex items-center gap-1.5 font-semibold hover:text-primary dark:hover:text-accent"
                        >
                          <span>{item.value}</span>
                          {item.external && <ExternalLinkIcon className="size-3.5 opacity-60" />}
                        </a>
                      ) : (
                        <p className="mt-1 font-semibold">{item.value}</p>
                      )}
                    </div>
                  </div>
                </GlowCard>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <JsonLd
        data={breadcrumbLd(locale, [
          { name: tNav("home"), path: "/" },
          { name: tNav("contact"), path: "/contact" },
        ])}
      />
    </>
  );
}
