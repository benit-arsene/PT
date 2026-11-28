"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  once = true,
  amount = 0.1,
  className,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();
  const offsetX = prefersReducedMotion ? 0 : x;
  const offsetY = prefersReducedMotion ? 0 : y;

  return (
    <motion.div
      className={className}
      initial={{ opacity: prefersReducedMotion ? 1 : 0, x: offsetX, y: offsetY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount, margin: "0px 0px -50px 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
