import { setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/hero";
import { MarqueeStrip } from "@/components/sections/marquee-strip";
import { StatsBand } from "@/components/sections/stats-band";
import { V5Spotlight } from "@/components/sections/v5-spotlight";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { TechBento } from "@/components/sections/tech-bento";
import { SpecialtiesSection } from "@/components/sections/specialties-section";
import { ServicesSection } from "@/components/sections/services-section";
import { ProcessSection } from "@/components/sections/process-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <MarqueeStrip />
      <StatsBand />
      <V5Spotlight />
      <ProductsShowcase featuredOnly />
      <TechBento />
      <SpecialtiesSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}

