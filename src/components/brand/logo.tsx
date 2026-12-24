import { cn } from "@/lib/utils";

/** Ultra Vision mark: a transducer-shaped arc emitting ultrasound waves. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={cn("size-9", className)} aria-hidden>
      <defs>
        <linearGradient id="uv-g" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#uv-g)" />
      <path d="M12 11v9a8 8 0 0 0 16 0v-9" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M14.5 30.5c3.4 1.6 7.6 1.6 11 0"
        stroke="#fff"
        strokeOpacity=".75"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M11.5 34c5.2 2.3 11.8 2.3 17 0"
        stroke="#fff"
        strokeOpacity=".45"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ className, locale }: { className?: string; locale?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="drop-shadow-sm dark:drop-shadow-[0_0_12px_var(--glow)]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight">
          Ultra<span className="text-primary dark:text-accent">Vision</span>
        </span>
        <span className="mt-1 text-[10px] font-medium tracking-wide text-muted-foreground">
          {locale === "ar" ? "وكيل Samsung Healthcare" : "Samsung Healthcare Partner"}
        </span>
      </span>
    </span>
  );
}
