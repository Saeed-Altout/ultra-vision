"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "motion/react";
import { useLocale } from "next-intl";

export function CountUp({
  to,
  suffix = "",
  duration = 2,
  grouping = false,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  grouping?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const locale = useLocale();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-SY" : "en-US", {
    useGrouping: grouping,
  }).format(value);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}
