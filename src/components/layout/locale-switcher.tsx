"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useTransition } from "react";
import { LanguagesIcon } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Nav");
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const [pending, startTransition] = useTransition();
  const next = locale === "ar" ? "en" : "ar";

  return (
    <Button
      variant="ghost"
      size="sm"
      disabled={pending}
      lang={next}
      onClick={() =>
        startTransition(() => {
          // @ts-expect-error — params are compatible with the current pathname
          router.replace({ pathname, params }, { locale: next, scroll: false });
        })
      }
      className="gap-1.5 font-semibold"
    >
      <LanguagesIcon className="size-4" />
      <span className={next === "ar" ? "font-[family-name:var(--font-cairo)]" : ""}>
        {t("language")}
      </span>
    </Button>
  );
}
