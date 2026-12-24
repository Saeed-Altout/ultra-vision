import { cn } from "@/lib/utils";

/**
 * Pure-CSS infinite marquee (no JS, SSR friendly). Content is duplicated once
 * for a seamless loop; hover pauses. Direction auto-adapts to RTL.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  gap = "2rem",
  className,
  pauseOnHover = true,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  gap?: string;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      dir="ltr"
      className={cn("group flex overflow-hidden mask-fade-x", className)}
      style={
        {
          "--marquee-duration": `${duration}s`,
          "--marquee-gap": gap,
          gap,
        } as React.CSSProperties
      }
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 items-center justify-around",
            reverse ? "animate-marquee-reverse" : "animate-marquee",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
          )}
          style={{ gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
