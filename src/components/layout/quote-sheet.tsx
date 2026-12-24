"use client";

import { useLocale, useTranslations } from "next-intl";
import { ClipboardListIcon, Trash2Icon, ArrowUpRightIcon, XIcon } from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import { products } from "@/data/products";
import { useQuoteStore } from "@/stores/quote-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { Locale } from "@/i18n/routing";

export function QuoteSheet() {
  const locale = useLocale() as Locale;
  const t = useTranslations("Quote");
  const tForms = useTranslations("Forms");
  const tCommon = useTranslations("Common");
  const { items, open, setOpen, remove, clear } = useQuoteStore();

  const selected = products.filter((p) => items.includes(p.slug));

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative" aria-label={t("title")}>
          <ClipboardListIcon className="size-5" />
          {selected.length > 0 && (
            <span className="absolute -end-0.5 -top-0.5 flex size-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-sm dark:bg-accent dark:text-accent-foreground dark:shadow-[0_0_12px_var(--glow)]">
              {selected.length}
            </span>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="end" closeLabel={tCommon("close")}>
        <SheetHeader>
          <div className="flex items-center gap-2">
            <SheetTitle>{t("title")}</SheetTitle>
            <Badge variant="glow">{t("count", { count: selected.length })}</Badge>
          </div>
          <SheetDescription className="sr-only">{t("title")}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-5 py-2">
          {selected.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-muted-foreground">
                <ClipboardListIcon className="size-7" />
              </div>
              <p className="max-w-xs text-sm text-muted-foreground">{t("empty")}</p>
              <Button variant="outline" size="sm" asChild onClick={() => setOpen(false)}>
                <Link href="/products">{t("browse")}</Link>
              </Button>
            </div>
          ) : (
            <ul className="grid gap-3">
              {selected.map((product) => (
                <li
                  key={product.slug}
                  className="flex items-start justify-between gap-3 rounded-xl border bg-card/70 p-3.5 transition-colors hover:border-primary/30"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setOpen(false)}
                      className="font-display text-sm font-semibold hover:text-primary"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                      {product.tagline[locale]}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("remove")}
                    onClick={() => {
                      remove(product.slug);
                      toast(tForms("toast.removedFromQuote"), { description: product.name });
                    }}
                  >
                    <XIcon className="size-4" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {selected.length > 0 && (
          <SheetFooter className="border-t">
            <Button asChild variant="gradient" size="lg" onClick={() => setOpen(false)}>
              <Link href="/request-demo">
                {t("proceed")}
                <ArrowUpRightIcon className="rtl-flip" />
              </Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={clear} className="text-muted-foreground">
              <Trash2Icon className="size-4" />
              {t("clear")}
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
