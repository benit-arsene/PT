"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface MagnetProps {
  children: ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

const SPRING = { stiffness: 200, damping: 20, mass: 0.3 };

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  className,
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const canHoverRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING);
  const y = useSpring(rawY, SPRING);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const hoverMedia = window.matchMedia("(hover: hover) and (pointer: fine)");

    const syncCapability = () => {
      canHoverRef.current = hoverMedia.matches;
    };

    const reset = () => {
      rawX.set(0);
      rawY.set(0);
      if (ref.current) {
        ref.current.style.willChange = "";
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!canHoverRef.current || event.pointerType !== "mouse") return;

      pointerRef.current = { x: event.clientX, y: event.clientY };

      if (frameRef.current !== null) return;

      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;

        const element = ref.current;
        if (!element) return;

        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distanceX = pointerRef.current.x - centerX;
        const distanceY = pointerRef.current.y - centerY;
        const isNear =
          Math.abs(distanceX) <= rect.width / 2 + padding &&
          Math.abs(distanceY) <= rect.height / 2 + padding;

        if (!isNear) {
          reset();
          return;
        }

        element.style.willChange = "transform";
        rawX.set(distanceX / Math.max(strength, 1));
        rawY.set(distanceY / Math.max(strength, 1));
      });
    };

    const handleLeave = () => reset();

    syncCapability();
    hoverMedia.addEventListener("change", syncCapability);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    return () => {
      hoverMedia.removeEventListener("change", syncCapability);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("blur", handleLeave);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      reset();
    };
  }, [padding, strength, prefersReducedMotion, rawX, rawY]);

  return (
    <motion.div ref={ref} className={className} style={{ x, y }}>
      {children}
    </motion.div>
  );
}
