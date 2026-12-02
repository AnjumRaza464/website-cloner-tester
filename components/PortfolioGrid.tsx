"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import TiltCard from "@/components/TiltCard";
import { portfolio, portfolioFilters } from "@/lib/mockData";

export default function PortfolioGrid() {
  const [filter, setFilter] = useState("All");
  const items =
    filter === "All" ? portfolio : portfolio.filter((p) => p.tag === filter);

  return (
    <>
      <div className="mb-14 flex flex-wrap justify-center gap-3">
        {portfolioFilters.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition ${
              filter === t
                ? "border-accent bg-accent text-white"
                : "border-line text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {items.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="mb-5 block break-inside-avoid"
            >
              <TiltCard max={7}>
                <Link
                  href={`/portfolio/${p.slug}`}
                  className="group relative block overflow-hidden rounded-lg"
                >
                  <div className="duotone-wrap grain relative">
                    <Image
                      src={p.cover}
                      alt={p.title}
                      width={1000}
                      height={p.tall ? 1300 : 720}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="duotone w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-bg/70 opacity-0 backdrop-blur-sm transition duration-500 group-hover:opacity-100">
                    <span className="eyebrow mb-2 text-accent-2">
                      {p.category}
                    </span>
                    <h3 className="display text-2xl text-white md:text-3xl">
                      {p.title}
                    </h3>
                    <span className="mt-4 text-xs uppercase tracking-[0.3em] text-accent">
                      View project →
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
