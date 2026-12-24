"use client";

import { useState } from "react";
import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "motion/react";
import { ArrowUpIcon, MessageCircleIcon } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingActions() {
  const { scrollY } = useScroll();
  const [showTop, setShowTop] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setShowTop(y > 500));

  return (
    <div className="fixed end-4 bottom-5 z-40 flex flex-col items-center gap-2.5 sm:end-6 sm:bottom-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 12 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex size-11 items-center justify-center rounded-full border bg-background/85 text-foreground shadow-lg backdrop-blur transition-colors hover:border-primary hover:text-primary dark:bg-card/85 dark:hover:shadow-[0_0_24px_-4px_var(--glow)]"
          >
            <ArrowUpIcon className="size-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={siteConfig.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="group relative flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-105"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/40"
        />
        <MessageCircleIcon className="relative size-6" />
      </a>
    </div>
  );
}
