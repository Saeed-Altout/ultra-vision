"use client";

import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRightIcon, CheckIcon, PlusIcon } from "lucide-react";
import { toast } from "sonner";

import { Link } from "@/i18n/navigation";
import type { Product } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { useQuoteStore } from "@/stores/quote-store";
import { GlowCard } from "@/components/motion/glow-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProductVisual } from "./product-visual";

export function ProductCard({ product }: { product: Product }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("ProductsSection");
  const tCommon = useTranslations("Common");
  const tForms = useTranslations("Forms");
  const { items, toggle } = useQuoteStore();
  const inQuote = items.includes(product.slug);

  function handleToggle() {
    const added = toggle(product.slug);
    toast(added ? tForms("toast.addedToQuote") : tForms("toast.removedFromQuote"), {
      description: product.name,
    });
  }

  return (
    <GlowCard className="flex h-full flex-col p-4">
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative">
          <ProductVisual
            product={product}
            className="transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div className="absolute start-3 bottom-3 flex gap-1.5">
            {product.isNew && <Badge variant="accent">{tCommon("new")}</Badge>}
            {product.featured && !product.isNew && (
              <Badge variant="default">{tCommon("featured")}</Badge>
            )}
          </div>
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col gap-3 px-1">
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="font-display text-lg font-bold transition-colors hover:text-primary dark:hover:text-accent"
          >
            {product.name}
          </Link>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {product.tagline[locale]}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {product.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-3">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/products/${product.slug}`}>
              {tCommon("viewDetails")}
              <ArrowUpRightIcon className="rtl-flip" />
            </Link>
          </Button>
          <Button
            type="button"
            variant={inQuote ? "default" : "secondary"}
            size="sm"
            onClick={handleToggle}
          >
            {inQuote ? <CheckIcon /> : <PlusIcon />}
            <span>{inQuote ? t("inQuote") : t("addToQuote")}</span>
          </Button>
        </div>
      </div>
    </GlowCard>
  );
}

