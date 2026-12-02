"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { homeSlides } from "@/lib/mockData";
import Magnetic from "@/components/Magnetic";
import Particles from "@/components/Particles";

export default function HomeSlider() {
  const [active, setActive] = useState(0);
  const count = homeSlides.length;
  const lock = useRef(false);
  const touchX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  // signature cursor-reactive spotlight (updates CSS vars, no re-render)
  const onPointer = (e: React.MouseEvent) => {
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const change = useCallback(
    (dir: number) => {
      setActive((a) => {
        const nextIdx = a + dir;
        if (nextIdx < 0 || nextIdx > count - 1) return a; // no loop
        if (lock.current) return a;
        lock.current = true;
        setTimeout(() => (lock.current = false), 850);
        return nextIdx;
      });
    },
    [count]
  );

  // autoplay — advance every 3s, looping (timer resets after any manual change)
  useEffect(() => {
    const t = setInterval(() => setActive((a) => (a + 1) % count), 3000);
    return () => clearInterval(t);
  }, [active, count]);

  // lock the page: the home slider never scrolls — the wheel changes slides
  useEffect(() => {
    const htmlPrev = document.documentElement.style.overflow;
    const bodyPrev = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = htmlPrev;
      document.body.style.overflow = bodyPrev;
    };
  }, []);

  // wheel + keyboard navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) < 8 && Math.abs(e.deltaX) < 8) return;
      const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) > 0 ? 1 : -1;
      change(d);
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) change(1);
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) change(-1);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [change]);

  const onTouchStart = (e: React.TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) change(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-screen overflow-hidden bg-bg"
      onMouseMove={onPointer}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* signature cursor spotlight */}
      <div className="hero-spotlight pointer-events-none absolute inset-0 z-[4]" />
      {/* horizontal track */}
      <div
        className="flex h-full"
        style={{
          width: `${count * 100}vw`,
          transform: `translateX(-${active * 100}vw)`,
          transition: "transform .85s cubic-bezier(.76,0,.24,1)",
        }}
      >
        {homeSlides.map((slide, i) => (
          <div key={slide.n} className="relative h-full w-screen overflow-hidden">
            {/* bg image + duotone */}
            <div className="absolute inset-0">
              <div className="duotone-wrap grain h-full w-full">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="duotone object-cover"
                  style={{
                    transform: i === active ? "scale(1)" : "scale(1.08)",
                    transition: "transform 1.6s ease",
                  }}
                />
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-bg/85 via-bg/40 to-bg/20" />

            {/* content */}
            <div className="container-w relative z-10 flex h-full items-center">
              <div className="max-w-2xl">
                <h1
                  className="display text-5xl text-white sm:text-6xl md:text-7xl"
                  style={{
                    transition: "all .9s ease .25s",
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? "translateY(0)" : "translateY(30px)",
                  }}
                >
                  {splitTitle(slide.title)}
                </h1>
                <p
                  className="mono-body mt-6 max-w-md text-sm text-muted"
                  style={{
                    transition: "all .9s ease .4s",
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? "translateY(0)" : "translateY(30px)",
                  }}
                >
                  {slide.text}
                </p>
                <div
                  style={{
                    transition: "all .9s ease .55s",
                    opacity: i === active ? 1 : 0,
                    transform: i === active ? "translateY(0)" : "translateY(30px)",
                  }}
                >
                  <Magnetic className="mt-9" strength={0.5}>
                    <Link href="/portfolio" className="btn-outline">
                      Read More
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* floating particles + orbital glow */}
      <Particles className="z-[2]" />
      <div className="pointer-events-none absolute right-[8%] top-[22%] z-[2] hidden md:block">
        <div className="float relative h-40 w-40">
          <span className="spin-orbit absolute inset-0 rounded-full border border-accent-2/30" />
          <span className="spin-orbit-rev absolute inset-4 rounded-full border border-accent/30" />
          <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_30px_8px_rgba(240,43,155,0.6)]" />
        </div>
      </div>

      {/* big numbers overlay — solid current on the right, outlined previous peeking left */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
        {active > 0 && (
          <span
            key={`prev-${active}`}
            className="slider-num slider-num-outline"
            style={{ left: "-2vw" }}
          >
            {active}
          </span>
        )}
        <span
          key={`cur-${active}`}
          className="slider-num slider-num-solid"
          style={{ right: "2vw" }}
        >
          {active + 1}
        </span>
      </div>

    </section>
  );
}

function splitTitle(title: string) {
  const words = title.split(" ");
  const mid = Math.ceil(words.length / 2);
  return (
    <>
      {words.slice(0, mid).join(" ")}
      <br />
      <span className="text-gradient">{words.slice(mid).join(" ")}</span>
    </>
  );
}
