import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function LocaleNotFound() {
  const t = useTranslations("NotFound");
  const tCommon = useTranslations("Common");

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-32 text-center">
      <p className="text-gradient font-display text-7xl font-black sm:text-8xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold sm:text-3xl">{t("title")}</h1>
      <p className="mt-3 max-w-md text-muted-foreground">{t("body")}</p>
      <Button asChild size="lg" variant="gradient" className="mt-8">
        <Link href="/">{tCommon("backHome")}</Link>
      </Button>
    </section>
  );
}

