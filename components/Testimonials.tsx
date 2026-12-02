"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/mockData";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  const pair = [testimonials[i], testimonials[(i + 1) % n]];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {pair.map((t, k) => (
            <motion.figure
              key={`${t.name}-${i}`}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) setI((v) => (v + 1) % n);
                else if (info.offset.x > 60) setI((v) => (v - 1 + n) % n);
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: k * 0.08 }}
              className="grain relative cursor-grab overflow-hidden rounded-xl brand-gradient p-8 text-center active:cursor-grabbing"
            >
              <div className="relative z-10">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={80}
                  height={80}
                  draggable={false}
                  className="duotone mx-auto mb-6 h-20 w-20 rounded-full object-cover ring-2 ring-white/30"
                />
                <blockquote className="mx-auto max-w-sm text-sm leading-relaxed text-white/95">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5">
                  <p className="display text-sm tracking-[0.2em] text-bg">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs text-bg/70">{t.role}</p>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-3">
        {testimonials.map((_, k) => (
          <button
            key={k}
            onClick={() => setI(k)}
            aria-label={`Go to testimonial ${k + 1}`}
            className={`h-3 rounded-full transition-all ${
              k === i ? "w-8 brand-gradient" : "w-3 bg-surface-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
