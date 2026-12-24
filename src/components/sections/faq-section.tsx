import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd, faqLd } from "@/components/seo/json-ld";

type FaqItem = { q: string; a: string };

export function FaqSection() {
  const t = useTranslations("Faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page max-w-4xl space-y-10">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <Reveal>
          <Accordion type="single" collapsible className="grid gap-3">
            {items.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
      {/* AEO / GEO structured FAQ schema */}
      <JsonLd data={faqLd(items)} />
    </section>
  );
}

