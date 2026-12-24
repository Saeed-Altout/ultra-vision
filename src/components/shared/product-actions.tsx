"use client";

import { useTranslations } from "next-intl";
import { ArrowUpRightIcon, CheckIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { useQuoteStore } from "@/stores/quote-store";
import { Button } from "@/components/ui/button";

export function ProductActions({ slug, name }: { slug: string; name: string }) {
  const t = useTranslations("ProductPage");
  const tProd = useTranslations("ProductsSection");
  const tForms = useTranslations("Forms");
  const { items, toggle } = useQuoteStore();
  const inQuote = items.includes(slug);

  function handleToggle() {
    const added = toggle(slug);
    toast(added ? tForms("toast.addedToQuote") : tForms("toast.removedFromQuote"), {
      description: name,
    });
  }

  return (
    <div className="flex flex-wrap gap-3 pt-2">
      <Button asChild size="lg" variant="gradient">
        <Link href="/request-demo">
          {t("requestDemo")}
          <ArrowUpRightIcon className="rtl-flip" />
        </Link>
      </Button>
      <Button
        type="button"
        size="lg"
        variant={inQuote ? "default" : "outline"}
        onClick={handleToggle}
      >
        {inQuote ? <CheckIcon /> : <PlusIcon />}
        {inQuote ? tProd("inQuote") : t("requestQuote")}
      </Button>
    </div>
  );
}
