"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/content";
import { Img } from "../Img";

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % heroSlides.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);

  return (
    <section aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative h-[640px] overflow-hidden lg:h-[720px]">
        {heroSlides.map((s, n) => (
          <div key={s.image} inert={n !== i} style={{ background: s.bg }} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}>
            <div className={`absolute inset-x-0 bottom-0 h-[46%] mix-blend-multiply transition-transform duration-[1800ms] ease-out lg:inset-y-6 lg:right-[4%] lg:left-[40%] lg:h-auto ${n === i ? "scale-100" : "scale-105"}`}>
              <Img src={s.image} alt="" priority={n === 0} contain sizes="(max-width: 1023px) 100vw, 60vw" className="[&_img]:brightness-[1.035]" />
            </div>
            {n === i && (
              <div className="wrap relative flex h-[54%] flex-col items-start justify-center lg:h-full" style={{ color: s.color }}>
                <p className="animate-rise mb-4 text-sm tracking-wide uppercase">{s.eyebrow}</p>
                <h2 className="h-hero animate-rise leading-none [animation-delay:100ms]">
                  {s.lines.map((line) => <span key={line} className="block">{line}</span>)}
                </h2>
                <Link href={s.href} className="btn btn-solid animate-rise mt-7 uppercase [animation-delay:200ms]">{s.cta}</Link>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {heroSlides.map((s, n) => (
          <button key={s.image} type="button" aria-label={`Slide ${n + 1}`} onClick={() => setI(n)}
            className={`h-2 rounded-full transition-all duration-300 ${n === i ? "bg-ink w-7" : "w-2 bg-black/20"}`} />
        ))}
      </div>
    </section>
  );
}
