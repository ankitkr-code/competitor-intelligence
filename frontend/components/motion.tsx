"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { usePathname } from "next/navigation";

// Shared Framer Motion helpers, kept subtle on purpose: a short page
// fade, staggered card entrances, a small hover lift, and count-up
// numbers. No ambient background animation, no scroll theatrics.

// --- Variants ---------------------------------------------------------------

export const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.03 } },
};

export const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3 } },
};

// --- Group + item -----------------------------------------------------------

/** Parent that staggers its <Item> children on mount. */
export function Stagger({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <motion.div variants={staggerParent} initial="hidden" animate="show" style={style}>
      {children}
    </motion.div>
  );
}

/** One staggered child. It fades up when its <Stagger> parent mounts. */
export function Item({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <motion.div variants={fadeUp} style={style}>
      {children}
    </motion.div>
  );
}

// --- Page transition ---------------------------------------------------------

/** Short fade between dashboard pages (keyed on the route). */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// --- Hover lift ---------------------------------------------------------------

/** Small lift on hover, for cards. */
export function Lift({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

// --- Count-up number ----------------------------------------------------------

/** Counts 0 to value on mount (dashboard stat cards). */
export function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(0, value, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [value]);
  return <>{display}</>;
}
