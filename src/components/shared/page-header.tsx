import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid mask-fade-y opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-3xl rounded-full bg-gradient-to-r from-primary/20 via-accent/25 to-primary/20 blur-3xl dark:from-primary/35 dark:via-accent/30 dark:to-primary/35"
      />
      <div className="relative container-page">
        <Reveal className="max-w-3xl space-y-4">
          {eyebrow && <Badge variant="glow">{eyebrow}</Badge>}
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl dark:glow-text">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{subtitle}</p>
          )}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
