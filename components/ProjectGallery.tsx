"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Reveal from "@/components/Reveal";

export default function ProjectGallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const step = useCallback(
    (d: number) =>
      setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  return (
    <>
      <div className="container-w grid gap-5 py-10 md:grid-cols-2">
        {images.map((g, i) => (
          <Reveal
            key={g}
            delay={(i % 2) * 80}
            className={i === 0 ? "md:col-span-2" : ""}
          >
            <button
              onClick={() => setOpen(i)}
              className="duotone-wrap grain block w-full cursor-pointer overflow-hidden rounded-lg"
              aria-label={`Open image ${i + 1}`}
            >
              <Image
                src={g}
                alt={`${title} ${i + 1}`}
                width={1300}
                height={900}
                sizes={i === 0 ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                className="duotone w-full object-cover transition duration-700 hover:scale-105"
              />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[9996] flex items-center justify-center bg-bg/92 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent"
              aria-label="Close"
            >
              ✕
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent"
              aria-label="Previous"
            >
              ‹
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line text-fg transition hover:border-accent hover:text-accent"
              aria-label="Next"
            >
              ›
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <motion.img
              key={open}
              src={images[open]}
              alt={`${title} ${open + 1}`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-full rounded-lg object-contain shadow-2xl"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
