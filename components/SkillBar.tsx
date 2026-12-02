"use client";

import { useEffect, useRef, useState } from "react";

export default function SkillBar({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fill, setFill] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setFill(value);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="mb-7">
      <div className="mb-2 flex items-center justify-between">
        <span className="display text-sm tracking-[0.15em] text-fg">
          {label}
        </span>
        <span className="text-sm font-bold text-accent-2">{fill}%</span>
      </div>
      <div className="h-[6px] w-full overflow-hidden rounded-full bg-surface-2">
        <div
          className="h-full rounded-full brand-gradient"
          style={{
            width: `${fill}%`,
            transition: "width 1.6s cubic-bezier(.2,.8,.2,1)",
          }}
        />
      </div>
    </div>
  );
}
