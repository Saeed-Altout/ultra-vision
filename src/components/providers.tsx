"use client";

import { ThemeProvider } from "next-themes";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children, dir }: { children: React.ReactNode; dir: "rtl" | "ltr" }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <MotionConfig reducedMotion="user">
        <ReactLenis root options={{ lerp: 0.1, duration: 1.15, smoothWheel: true }}>
          {children}
        </ReactLenis>
      </MotionConfig>
      <Toaster position={dir === "rtl" ? "bottom-left" : "bottom-right"} dir={dir} />
    </ThemeProvider>
  );
}
