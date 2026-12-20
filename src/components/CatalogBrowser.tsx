"use client";

import { useState } from "react";
import type { Product } from "@/lib/catalog";
import { Icon } from "./icons";
import { Img } from "./Img";
import { ProductCard } from "./ProductCard";

const byTitle = (a: Product, b: Product) => a.title.localeCompare(b.title, undefined, { numeric: true });
const sorts: Record<string, (a: Product, b: Product) => number> = {
  Featured: () => 0,
  "Alphabetically, A-Z": byTitle,
  "Alphabetically, Z-A": (a, b) => byTitle(b, a),
};
const filters = [{ title: "Category", key: "category" }, { title: "Range", key: "range" }] as const;

export function CatalogBrowser({ products }: { products: Product[] }) {
  const [sort, setSort] = useState("Featured");
  const [checked, setChecked] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [selected, setSelected] = useState<Product[]>([]);
  const [showTable, setShowTable] = useState(false);

  // options within one group are alternatives; the two groups narrow each other
  const visible = products
    .filter((p) => filters.every(({ key }) => {
      const wanted = checked.filter((c) => c.startsWith(`${key}:`));
      return !wanted.length || wanted.includes(`${key}:${p[key]}`);
    }))
    .sort(sorts[sort]);

  const toggle = (value: string) => setChecked((list) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]));
  const toggleCompare = (p: Product) =>
    setSelected((list) => (list.includes(p) ? list.filter((x) => x !== p) : [...list, p].slice(0, 4)));

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[216px_1fr]">
      <aside>
        <button type="button" onClick={() => setFiltersOpen((o) => !o)} className="btn btn-outline w-full lg:hidden">Filter and sort</button>
        <div className={`space-y-5 text-sm lg:block ${filtersOpen ? "mt-4" : "hidden"}`}>
          <label className="block">
            <span className="mb-2 block font-medium">Sort by:</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="field !py-2.5">
              {Object.keys(sorts).map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="flex cursor-pointer items-center gap-3">
            <span className="font-medium">Compare</span>
            <input type="checkbox" checked={comparing} onChange={(e) => { setComparing(e.target.checked); setSelected([]); }} className="peer sr-only" />
            <span className="peer-checked:bg-ink relative h-6 w-11 rounded-full bg-black/15 transition-colors after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5 peer-focus-visible:ring-2" />
          </label>
          {filters.map(({ title, key }) => {
            const values = [...new Set(products.map((p) => p[key]))];
            return values.length > 1 && (
              <details key={key} open className="border-line group border-t pt-4">
                <summary className="flex justify-between font-medium">{title}<Icon name="down" size={14} className="transition-transform group-open:rotate-180" /></summary>
                <ul className="mt-3 space-y-2">
                  {values.map((v) => (
                    <li key={v}>
                      <label className="flex cursor-pointer items-center gap-2.5">
                        <input type="checkbox" checked={checked.includes(`${key}:${v}`)} onChange={() => toggle(`${key}:${v}`)} className="accent-ink size-3.5" />
                        {v} ({products.filter((p) => p[key] === v).length})
                      </label>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </aside>

      <div className="min-w-0">
        <p className="mb-3">{visible.length} {visible.length === 1 ? "product" : "products"}</p>
        {visible.length ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:gap-[21px] 2xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard key={p.handle} product={p}>
                {comparing && (
                  <label className="mt-3 flex cursor-pointer items-center gap-2 text-sm">
                    <input type="checkbox" checked={selected.includes(p)} onChange={() => toggleCompare(p)} disabled={!selected.includes(p) && selected.length === 4} className="accent-ink" />
                    Compare
                  </label>
                )}
              </ProductCard>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center">No products match these filters.</p>
        )}
        {comparing && (
          <div className="card animate-rise sticky bottom-4 z-20 mt-6 flex flex-wrap items-center gap-4 p-4 shadow-lg">
            {selected.map((p) => (
              <span key={p.handle} className="relative block size-14"><Img src={p.images[0]} alt={p.title} sizes="56px" contain /></span>
            ))}
            <span className="text-sm">{selected.length} of 4 selected</span>
            <button type="button" disabled={selected.length < 2} onClick={() => setShowTable(true)} className="btn btn-solid ml-auto disabled:opacity-40">Compare</button>
            <button type="button" onClick={() => setSelected([])} className="underline-on text-sm">Clear all</button>
          </div>
        )}
      </div>

      {showTable && (
        <div role="dialog" aria-modal="true" aria-label="Compare products" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="rounded-card max-h-full w-full max-w-4xl overflow-auto bg-white p-5">
            <div className="mb-4 flex justify-between">
              <h2 className="h-section">Compare products</h2>
              <button type="button" aria-label="Close" onClick={() => setShowTable(false)}><Icon name="close" /></button>
            </div>
            <div className="grid auto-cols-[minmax(150px,1fr)] grid-flow-col gap-4">
              {selected.map((p) => (
                <div key={p.handle} className="text-sm">
                  <span className="relative block aspect-square"><Img src={p.images[0]} alt="" sizes="200px" contain /></span>
                  <p className="mt-2 text-lg font-medium">{p.title}</p>
                  <p className="text-muted">{p.category}</p>
                  <p className="border-line mt-3 border-t pt-3">{p.range}</p>
                  <ul className="border-line mt-3 space-y-1 border-t pt-3">
                    {p.variants.map((v) => <li key={v.label}>{[v.volume, v.size, `${v.depth} deep`].filter(Boolean).join(", ")}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
