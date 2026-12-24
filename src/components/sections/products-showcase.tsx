"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRightIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { categories, products, type ProductCategory } from "@/data/products";
import type { Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { Button } from "@/components/ui/button";

export function ProductsShowcase({
  featuredOnly = false,
  showHeading = true,
}: {
  featuredOnly?: boolean;
  showHeading?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("ProductsSection");
  const tCommon = useTranslations("Common");
  const [active, setActive] = useState<"all" | ProductCategory>("all");

  const base = featuredOnly ? products.filter((p) => p.featured) : products;
  const list = active === "all" ? base : base.filter((p) => p.category === active);

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page space-y-10">
        {showHeading && (
          <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        )}

        {/* Category filter pills */}
        {!featuredOnly && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActive("all")}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                active === "all"
                  ? "border-primary bg-primary text-primary-foreground shadow-md dark:shadow-[0_0_24px_-6px_var(--glow)]"
                  : "border-border bg-card hover:border-primary/40",
              )}
            >
              {t("all")} ({base.length})
            </button>
            {categories.map((cat) => {
              const count = base.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActive(cat.id)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-semibold transition-all",
                    active === cat.id
                      ? "border-primary bg-primary text-primary-foreground shadow-md dark:shadow-[0_0_24px_-6px_var(--glow)]"
                      : "border-border bg-card hover:border-primary/40",
                  )}
                >
                  {cat.label[locale]} ({count})
                </button>
              );
            })}
          </div>
        )}

        {list.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">{t("empty")}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}

        {featuredOnly && (
          <div className="flex justify-center pt-2">
            <Button asChild size="lg" variant="outline">
              <Link href="/products">
                {tCommon("viewAll")}
                <ArrowUpRightIcon className="rtl-flip" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
