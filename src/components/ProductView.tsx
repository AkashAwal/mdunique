"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { exportPromises } from "@/data/content";
import { ranges, type Product } from "@/lib/catalog";
import { Icon } from "./icons";
import { Img } from "./Img";
import { InquireButton } from "./ui";

export function ProductView({ product: p, heading: Heading = "h1" }: { product: Product; heading?: "h1" | "h2" }) {
  const [image, setImage] = useState(0);
  const [size, setSize] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const many = p.variants.length > 1;
  const label = many ? `${p.title}, ${p.variants[size].label}` : p.title;
  const volumes = p.variants.some((v) => v.volume);
  const features = [
    { icon: "leaf", text: "Compostable" },
    { icon: "cane", text: "Sugarcane fibre" },
    { icon: "heat", text: "Microwave safe" },
    { icon: "cold", text: "Freezer safe" },
    ...(p.range === "Performance" ? [{ icon: "drop", text: "Oil and grease resistant" } as const] : []),
  ] as const;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-[42px]">
      <div className="min-w-0">
        <div className="card relative aspect-square">
          <Img key={image} src={p.images[image]} alt={p.title} sizes="(max-width: 1023px) 100vw, 800px" contain={!p.fill} priority={Heading === "h1"} />
          <button type="button" aria-label="Zoom image" onClick={() => zoom.current?.showModal()} className="absolute top-4 right-4"><Icon name="zoom" /></button>
        </div>
        {p.images.length > 1 && (
          <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto">
            {p.images.map((src, i) => (
              <button key={src} type="button" aria-label={`Image ${i + 1}`} aria-pressed={i === image} onClick={() => setImage(i)}
                className={`rounded-card relative size-20 shrink-0 overflow-hidden border ${i === image ? "border-ink" : "border-line"}`}>
                <Img src={src} alt="" sizes="80px" contain={!p.fill} />
              </button>
            ))}
          </div>
        )}
        <dialog ref={zoom} aria-label={p.title} onClick={() => zoom.current?.close()} className="m-auto h-[90vh] w-[90vw] bg-white backdrop:bg-black/60">
          <span className="relative block size-full"><Img src={p.images[image]} alt={p.title} sizes="90vw" contain /></span>
        </dialog>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <p className="text-muted text-sm uppercase">{p.category}</p>
          <Heading className="h-page">{p.title}</Heading>
          <p className="flex flex-wrap items-center gap-3 text-sm">
            <span className="bg-accent rounded-full px-3 py-1 text-white">{p.range}</span>
            {ranges[p.range]}
          </p>
          <p className="max-w-prose leading-relaxed">{p.description}</p>
        </div>

        {many && (
          <fieldset>
            <legend className="mb-3 font-medium">Size</legend>
            <div className="flex flex-wrap gap-3">
              {p.variants.map((v, i) => (
                <button key={v.label} type="button" aria-pressed={i === size} onClick={() => setSize(i)}
                  className={`rounded-full border px-5 py-2 text-sm ${i === size ? "border-ink ring-ink ring-1" : "border-line"}`}>{v.label}</button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="card">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft">
              <tr>{[many ? "Option" : "Type", "Size", "Depth", ...(volumes ? ["Volume"] : [])].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody>
              {p.variants.map((v, i) => (
                <tr key={v.label} className={`border-line border-t ${many && i === size ? "bg-accent/10" : ""}`}>
                  {[v.label, v.size, v.depth, ...(volumes ? [v.volume] : [])].map((c, n) => <td key={n} className="px-4 py-2.5">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {features.map((f) => (
            <li key={f.text} className="flex items-center gap-2"><Icon name={f.icon} size={26} className="text-accent" />{f.text}</li>
          ))}
        </ul>

        <div className="border-line flex flex-wrap gap-3 border-t pt-5">
          <InquireButton product={label} variant="solid" className="min-w-48 flex-1" />
          <Link href="/faq" className="btn btn-outline">Read the FAQ</Link>
        </div>

        <ul className="grid grid-cols-2 gap-4 text-sm">
          {/* the first four are the ordering and shipping points */}
          {exportPromises.slice(0, 4).map((c) => (
            <li key={c.title} className="flex items-center gap-3">
              <span className="text-accent bg-accent/10 flex size-11 shrink-0 items-center justify-center rounded-full"><Icon name={c.icon} size={22} /></span>
              {c.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
