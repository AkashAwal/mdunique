"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

/** Swipeable scroll-snap carousel with the theme's pill dots and arrows. */
export function Slider({ children, itemClass, gap = "gap-4 lg:gap-[30px]" }: {
  children: React.ReactNode; itemClass: string; gap?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [{ page, pages }, setState] = useState({ page: 0, pages: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el?.clientWidth) return; // hidden or not laid out yet
    const max = el.scrollWidth - el.clientWidth;
    const count = max > 4 ? Math.ceil(max / el.clientWidth - 0.05) + 1 : 1;
    setState({ pages: count, page: count > 1 ? Math.round((el.scrollLeft / max) * (count - 1)) : 0 });
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, [measure]);

  const go = (to: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) / (pages - 1)) * to, behavior: "smooth" });
  };

  return (
    <div>
      <div ref={track} onScroll={measure} className={`no-scrollbar flex snap-x snap-mandatory overflow-x-auto ${gap}`}>
        {Children.map(children, (child) => (
          <div className={`shrink-0 snap-start ${itemClass}`}>{child}</div>
        ))}
      </div>
      {pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-2">
          <button type="button" aria-label="Previous" disabled={page === 0} onClick={() => go(page - 1)} className="p-1 disabled:opacity-30">
            <Icon name="left" size={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-label={`Page ${i + 1}`} onClick={() => go(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === page ? "bg-ink w-7" : "w-2 bg-black/20"}`} />
          ))}
          <button type="button" aria-label="Next" disabled={page === pages - 1} onClick={() => go(page + 1)} className="p-1 disabled:opacity-30">
            <Icon name="right" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
