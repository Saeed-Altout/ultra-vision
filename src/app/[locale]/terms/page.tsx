import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.terms" });
  return buildMetadata({
    locale,
    path: "/terms",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages.terms" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const isAr = locale === "ar";
  const sections = isAr
    ? [
        {
          h: "1. نطاق الاستخدام",
          p: "يقدّم هذا الموقع معلومات تعريفية وتسويقية حول أجهزة الموجات فوق الصوتية من Samsung Healthcare التي توفّرها شركة ألترا فيجن. لا يُعد أي محتوى على الموقع استشارة طبية أو بديلاً عن دليل الاستخدام الرسمي للجهاز.",
        },
        {
          h: "2. دقة المواصفات وتوفّر الميزات",
          p: "نبذل قصارى جهدنا للحفاظ على دقة المعلومات، غير أن توفّر الميزات والبرمجيات والمجسات يختلف بحسب إعدادات كل جهاز وإصدار البرنامج والموافقات التنظيمية. المرجع النهائي لأي عملية شراء هو عرض السعر والعقد الرسمي.",
        },
        {
          h: "3. الملكية الفكرية والعلامات التجارية",
          p: "جميع العلامات التجارية المذكورة مثل Samsung وHERA وCrystal Architecture وLive ViewAssist وBiometryAssist وNerveTrack وS-Shearwave وMV-Flow مملوكة لشركة Samsung Electronics / Samsung Medison. النصوص والتصاميم الخاصة بالموقع مملوكة لشركة ألترا فيجن.",
        },
        {
          h: "4. عروض الأسعار والعروض التجريبية",
          p: "إرسال نموذج طلب العرض التجريبي أو عرض السعر لا يُنشئ التزاماً تعاقدياً حتى يتم تأكيده خطياً من قبل ألترا فيجن.",
        },
        {
          h: "5. التواصل",
          p: `لأي استفسار حول هذه الشروط، يُرجى التواصل معنا عبر ${siteConfig.contact.email}.`,
        },
      ]
    : [
        {
          h: "1. Scope of use",
          p: "This website provides informational and marketing material about Samsung Healthcare ultrasound systems distributed by Ultra Vision. Nothing on this site constitutes medical advice or replaces official operator manuals.",
        },
        {
          h: "2. Specifications & feature availability",
          p: "While we strive for accuracy, feature, software and transducer availability varies by system configuration, software revision and local regulatory approval. The formal quotation and contract govern any purchase.",
        },
        {
          h: "3. Intellectual property & trademarks",
          p: "Samsung, HERA, Crystal Architecture, Live ViewAssist, BiometryAssist, NerveTrack, S-Shearwave and MV-Flow are trademarks of Samsung Electronics / Samsung Medison. Original site copy and design belong to Ultra Vision.",
        },
        {
          h: "4. Demos & quotations",
          p: "Submitting a demo or quotation request does not create a binding agreement until confirmed in writing by Ultra Vision.",
        },
        {
          h: "5. Contact",
          p: `For questions regarding these terms, contact us at ${siteConfig.contact.email}.`,
        },
      ];

  return (
    <>
      <PageHeader title={t("metaTitle")} subtitle={`${tCommon("lastUpdated")}: 2026-12-25`} />
      <section className="py-16 sm:py-20">
        <div className="container-page max-w-3xl space-y-8">
          {sections.map((s) => (
            <article key={s.h} className="space-y-2.5">
              <h2 className="font-display text-xl font-bold">{s.h}</h2>
              <p className="leading-relaxed text-muted-foreground">{s.p}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
