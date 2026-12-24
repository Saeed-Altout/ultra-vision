import Image from "next/image";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * Displays the official high-resolution Samsung Healthcare studio image
 * on a sleek illuminated studio stage with dark-mode cyan glow.
 */
export function ProductVisual({
  product,
  className,
  size = "card",
  priority = false,
}: {
  product: Pick<Product, "name" | "series" | "image" | "hue">;
  className?: string;
  size?: "card" | "hero";
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl border border-primary/10 bg-gradient-to-b from-secondary/90 via-background to-secondary/70 p-5 dark:border-white/10 dark:from-[#0C1844] dark:via-[#081131] dark:to-[#050B22]",
        size === "hero" ? "aspect-[4/3] p-8 sm:aspect-[16/11]" : "aspect-[4/3]",
        className,
      )}
    >
      {/* Subtle studio lighting & dark-mode cyan glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto size-56 -translate-y-1/2 rounded-full bg-gradient-to-tr from-primary/15 via-accent/20 to-transparent blur-3xl dark:from-primary/35 dark:via-accent/30"
        style={{ filter: product.hue ? `blur(48px) hue-rotate(${product.hue}deg)` : undefined }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dots opacity-30 dark:opacity-20"
      />

      {/* Series watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute start-3.5 top-3 z-10 font-display text-[11px] font-bold tracking-[0.18em] text-muted-foreground/80 uppercase dark:text-white/55"
      >
        SAMSUNG · {product.series}
      </span>

      {/* Official Samsung Healthcare transparent PNG */}
      <div className="relative z-10 h-full w-full">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes={
            size === "hero"
              ? "(max-width: 1024px) 100vw, 560px"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          }
          className="object-contain object-center drop-shadow-[0_18px_28px_rgba(10,26,92,0.22)] transition-transform duration-500 group-hover:scale-105 dark:drop-shadow-[0_18px_36px_rgba(41,182,246,0.28)]"
        />
      </div>

      {/* Model pill */}
      <span className="absolute end-3 bottom-3 z-10 rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[10px] font-semibold text-foreground/85 backdrop-blur dark:border-white/15 dark:bg-black/40 dark:text-white/90">
        {product.name}
      </span>
    </div>
  );
}
