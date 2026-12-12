"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/hooks/use-safe-reduced-motion";

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}) {
  const reduce = useSafeReducedMotion();

  if (immediate || reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={`reveal-motion ${className ?? ""}`}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
