import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * Clean vector representation of a Samsung ultrasound system with a live
 * scanning sector animation and subtle dark-mode cyan glow.
 */
export function ProductVisual({
  product,
  className,
  size = "card",
}: {
  product: Pick<Product, "name" | "series" | "category" | "hue">;
  className?: string;
  size?: "card" | "hero";
}) {
  const isPortable = product.category === "point-of-care";

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-navy via-[color-mix(in_oklch,var(--navy)_75%,var(--primary))] to-primary/80 p-6 text-white",
        size === "hero" ? "aspect-[4/3] sm:aspect-[16/10]" : "aspect-[16/10]",
        className,
      )}
      style={{ filter: product.hue ? `hue-rotate(${product.hue}deg)` : undefined }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -end-10 -top-10 size-44 rounded-full bg-accent/35 blur-3xl"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-25" />

      {/* Series watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute start-4 top-3 font-display text-xs font-bold tracking-[0.2em] text-white/60 uppercase"
      >
        SAMSUNG · {product.series}
      </span>

      {/* Stylised ultrasound unit */}
      <svg
        viewBox="0 0 260 180"
        fill="none"
        className={cn(
          "relative z-10 drop-shadow-2xl",
          size === "hero" ? "w-4/5 max-w-md" : "w-3/4 max-w-[220px]",
        )}
        aria-hidden
      >
        {/* Floor shadow */}
        <ellipse cx="130" cy="166" rx="68" ry="7" fill="black" fillOpacity="0.35" />

        {isPortable ? (
          /* Hand-carried laptop ultrasound */
          <g>
            {/* Screen lid */}
            <rect
              x="64"
              y="34"
              width="132"
              height="84"
              rx="8"
              fill="#0B1538"
              stroke="#60A5FA"
              strokeOpacity="0.55"
              strokeWidth="2"
            />
            {/* Scan sector */}
            <path d="M130 48 L95 104 A64 64 0 0 0 165 104 Z" fill="url(#scan-grad)" />
            <g className="origin-[130px_48px] animate-scan">
              <line
                x1="130"
                y1="48"
                x2="130"
                y2="108"
                stroke="#38BDF8"
                strokeWidth="1.5"
                strokeOpacity="0.9"
              />
            </g>
            {/* Keyboard base */}
            <path d="M52 120 H208 L220 144 H40 Z" fill="#E2E8F0" />
            <rect x="68" y="126" width="124" height="10" rx="3" fill="#1E293B" fillOpacity="0.8" />
            <circle cx="130" cy="139" r="3" fill="#38BDF8" />
          </g>
        ) : (
          /* Cart-based ultrasound */
          <g>
            {/* Main monitor */}
            <rect
              x="74"
              y="14"
              width="112"
              height="72"
              rx="7"
              fill="#07102E"
              stroke="#60A5FA"
              strokeOpacity="0.6"
              strokeWidth="2"
            />
            {/* Ultrasound sector */}
            <path d="M130 24 L98 76 A56 56 0 0 0 162 76 Z" fill="url(#scan-grad)" />
            <circle
              cx="130"
              cy="54"
              r="14"
              stroke="#38BDF8"
              strokeDasharray="3 3"
              strokeOpacity="0.8"
            />
            <g className="origin-[130px_24px] animate-scan">
              <line x1="130" y1="24" x2="130" y2="80" stroke="#38BDF8" strokeWidth="1.5" />
            </g>
            {/* Monitor arm */}
            <rect x="125" y="86" width="10" height="14" rx="2" fill="#94A3B8" />
            {/* Touchscreen + console */}
            <rect
              x="92"
              y="96"
              width="76"
              height="14"
              rx="4"
              fill="#0F172A"
              stroke="#38BDF8"
              strokeOpacity="0.4"
            />
            <path d="M84 110 H176 L184 122 H76 Z" fill="#F1F5F9" />
            {/* Tower body */}
            <rect x="104" y="122" width="52" height="36" rx="5" fill="#E2E8F0" />
            <line
              x1="112"
              y1="132"
              x2="148"
              y2="132"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="112"
              y1="140"
              x2="148"
              y2="140"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="112"
              y1="148"
              x2="148"
              y2="148"
              stroke="#94A3B8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Wheels */}
            <circle cx="108" cy="162" r="5" fill="#1E293B" />
            <circle cx="152" cy="162" r="5" fill="#1E293B" />
          </g>
        )}

        <defs>
          <radialGradient id="scan-grad" cx="0.5" cy="0.1" r="0.9">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#1D4ED8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#07102E" stopOpacity="0.05" />
          </radialGradient>
        </defs>
      </svg>

      {/* Bottom tech pill */}
      <span className="absolute end-3 bottom-3 rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur">
        {product.name}
      </span>
    </div>
  );
}
