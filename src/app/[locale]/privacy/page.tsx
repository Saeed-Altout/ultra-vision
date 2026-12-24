import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/shared/page-header";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = await getTranslations({ locale, namespace: "Pages.privacy" });
  return buildMetadata({
    locale,
    path: "/privacy",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = (await params) as { locale: Locale };
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Pages.privacy" });
  const tCommon = await getTranslations({ locale, namespace: "Common" });

  const isAr = locale === "ar";
  const sections = isAr
    ? [
        {
          h: "1. البيانات التي نجمعها",
          p: "عند تواصلك معنا أو طلبك عرضاً تجريبياً أو عرض سعر أو اشتراكك في النشرة البريدية، نجمع فقط المعلومات التي تُدخلها طوعاً مثل: الاسم، البريد الإلكتروني، رقم الهاتف، اسم المنشأة الصحية، المدينة، والتخصص والأجهزة التي تهمك.",
        },
        {
          h: "2. كيف نستخدم بياناتك",
          p: "نستخدم بياناتك للرد على استفساراتك، وترتيب العروض التجريبية، وإعداد عروض الأسعار، وتقديم الدعم الفني والتدريب، وإرسال التحديثات البريدية في حال اشتراكك.",
        },
        {
          h: "3. مشاركة البيانات وحمايتها",
          p: "لا نبيع بياناتك ولا نؤجرها لأي طرف ثالث. نقتصر في الوصول إلى البيانات على فريق المبيعات والدعم الفني المخوّل، وقد نشارك معلومات المشروع مع الشركة المصنّعة فقط عند الحاجة لتنفيذ الضمان أو الدعم التقني.",
        },
        {
          h: "4. ملفات تعريف الارتباط والتخزين المحلي",
          p: "يستخدم الموقع التخزين المحلي في متصفحك فقط لحفظ تفضيل المظهر (فاتح/داكن) وقائمة الأجهزة المختارة لطلب السعر، كما نستخدم تحليلات مجمّعة غير شخصية لقياس سرعة وأداء الموقع.",
        },
        {
          h: "5. حقوقك والتواصل معنا",
          p: `يمكنك في أي وقت طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر مراسلتنا على ${siteConfig.contact.email}.`,
        },
      ]
    : [
        {
          h: "1. Information we collect",
          p: "When you contact us, request a demo or quotation, or subscribe to our newsletter, we collect only the details you voluntarily submit: name, email address, phone number, healthcare facility name, city, specialty and systems of interest.",
        },
        {
          h: "2. How we use your information",
          p: "We use your details to respond to enquiries, schedule product demonstrations, prepare quotations, deliver technical support and training, and send newsletter updates if you subscribed.",
        },
        {
          h: "3. Sharing & protection",
          p: "We never sell or rent your personal data. Access is limited to authorised sales and service personnel, and project details are only shared with the manufacturer when required for warranty or technical support.",
        },
        {
          h: "4. Cookies & local storage",
          p: "We use browser local storage solely to remember your theme preference (light/dark) and your selected quote list. Aggregated, privacy-friendly analytics are used to monitor site performance.",
        },
        {
          h: "5. Your rights & contact",
          p: `You may request access to, correction of, or deletion of your personal data at any time by emailing ${siteConfig.contact.email}.`,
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
