"use client";

import { useState } from "react";

export default function Accordion({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const active = open === i;
        return (
          <div key={item.title}>
            <button
              onClick={() => setOpen(active ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={`display text-lg transition md:text-xl ${
                  active ? "text-accent" : "text-fg"
                }`}
              >
                {item.title}
              </span>
              <span className="text-2xl text-accent">{active ? "−" : "+"}</span>
            </button>
            <div
              className="overflow-hidden transition-all duration-500"
              style={{ maxHeight: active ? 200 : 0 }}
            >
              <p className="pb-6 text-sm leading-relaxed text-muted">
                {item.text}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
