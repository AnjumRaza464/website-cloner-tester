"use client";

import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  // home is a non-scrolling slider — no progress bar there
  if (pathname === "/") return null;

  return (
    <motion.div
      className="brand-gradient fixed left-0 top-0 z-[70] h-[3px] w-full origin-left"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
