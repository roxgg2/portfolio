"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Pointer-following cursor ring. Rendered only for fine pointers and
 * disabled when the user prefers reduced motion.
 */
export function AnimatedCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [hidden, setHidden] = React.useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setHidden(false);
      const target = event.target as HTMLElement | null;
      setHovering(
        Boolean(
          target?.closest(
            'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]',
          ),
        ),
      );
    };
    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70]">
      <motion.div
        className="absolute -ml-4 -mt-4 size-8 rounded-full border border-primary/60"
        style={{ x: springX, y: springY }}
        animate={{
          scale: hovering ? 1.85 : 1,
          opacity: hidden ? 0 : hovering ? 0.75 : 0.45,
          backgroundColor: hovering
            ? "hsl(var(--primary) / 0.12)"
            : "hsl(var(--primary) / 0)",
        }}
        transition={{ duration: 0.22 }}
      />
      <motion.div
        className="absolute -ml-[3px] -mt-[3px] size-1.5 rounded-full bg-primary"
        style={{ x, y }}
        animate={{ opacity: hidden ? 0 : 1, scale: hovering ? 0 : 1 }}
        transition={{ duration: 0.18 }}
      />
    </div>
  );
}
