"use client";

import { useState } from "react";
import { hotspots } from "@/data/content";
import { Img } from "../Img";
import { SectionHead } from "../ui";

export function Hotspots() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="wrap section">
      <SectionHead title="A closer look" href="/products/5cp-takeaway-meal-tray-with-lid" link="View this tray" />
      <div className="card relative mx-auto aspect-3/2 max-w-[1100px] !overflow-visible">
        <Img src="/products/5cp-takeaway-meal-tray-with-lid-1.webp" alt="Five compartment meal tray filled with food, beside its lid" sizes="(max-width: 1100px) 100vw, 1100px" />
        {hotspots.map((h, i) => (
          <div key={h.title} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%` }} onMouseEnter={() => setOpen(i)} onMouseLeave={() => setOpen(null)}>
            <button type="button" aria-label={h.title} aria-expanded={open === i} onClick={() => setOpen(i)} onFocus={() => setOpen(i)} onBlur={() => setOpen(null)}
              className="relative flex size-7 -translate-1/2 items-center justify-center rounded-full bg-white shadow">
              <span className="animate-ring absolute inset-0 rounded-full bg-white" />
              <span className="bg-ink relative size-2 rounded-full" />
            </button>
            <div role="tooltip" className={`card absolute top-4 z-10 w-48 p-4 text-sm shadow-lg transition-all duration-200 lg:w-64 ${h.x > 50 ? "right-0" : "left-0"} ${open === i ? "visible opacity-100" : "invisible translate-y-2 opacity-0"}`}>
              <p className="mb-1 font-medium">{h.title}</p>
              <p>{h.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
