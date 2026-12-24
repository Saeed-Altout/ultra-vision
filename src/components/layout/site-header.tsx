"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { MenuIcon, ArrowUpRightIcon } from "lucide-react";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetDescription,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import { LocaleSwitcher } from "./locale-switcher";
import { QuoteSheet } from "./quote-sheet";

export const navItems = [
  { href: "/products", key: "products" },
  { href: "/technology", key: "technology" },
  { href: "/solutions", key: "solutions" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 16);
    setHidden(y > 400 && y > prev && !open);
  });

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4"
    >
      <div
        className={cn(
          "container-page flex h-16 items-center justify-between gap-4 rounded-2xl border border-transparent transition-all duration-500",
          scrolled &&
            "border-border/60 bg-background/75 shadow-lg shadow-navy/5 backdrop-blur-xl dark:bg-background/60 dark:shadow-[0_0_40px_-15px_var(--glow)]",
        )}
      >
        <Link href="/" aria-label="Ultra Vision" className="shrink-0">
          <Logo locale={locale} />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                    isActive(item.href) && "text-foreground",
                  )}
                >
                  {isActive(item.href) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-secondary dark:bg-white/[0.07] dark:shadow-[0_0_20px_-6px_var(--glow)]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <QuoteSheet />
          <div className="hidden sm:flex sm:items-center sm:gap-1">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
          <Button asChild size="sm" variant="gradient" className="ms-1 hidden md:inline-flex">
            <Link href="/request-demo">
              {t("demo")}
              <ArrowUpRightIcon className="rtl-flip" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label={t("menu")}>
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="end" closeLabel={t("menu")} className="p-0">
              <div className="border-b p-5">
                <SheetTitle asChild>
                  <div>
                    <Logo locale={locale} />
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">{t("menu")}</SheetDescription>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-3">
                <ul className="grid gap-1">
                  {[{ href: "/", key: "home" } as const, ...navItems].map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: locale === "ar" ? -16 : 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                    >
                      <SheetClose asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            "flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-secondary",
                            (item.href === "/" ? pathname === "/" : isActive(item.href)) &&
                              "bg-secondary text-primary dark:text-accent",
                          )}
                        >
                          {t(item.key)}
                        </Link>
                      </SheetClose>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="grid gap-3 border-t p-5">
                <div className="flex items-center justify-between">
                  <LocaleSwitcher />
                  <ThemeToggle />
                </div>
                <Button asChild variant="gradient" size="lg" onClick={() => setOpen(false)}>
                  <Link href="/request-demo">{t("demo")}</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
