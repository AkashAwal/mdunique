import data from "@/data/bagasse.json";

export type Variant = { label: string; size: string; depth: string; volume?: string };
export type Product = {
  handle: string;
  title: string;
  category: string;
  range: string;
  description: string;
  variants: Variant[];
  images: string[];
  /** photos have a tinted studio backdrop, so they fill the frame instead of floating on white */
  fill: boolean;
};

export const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Too low-resolution to show to customers. */
const hidden = [9];
const tinted = ["round-plate", "round-takeaway-bowl-with-pet-lid", "rectangular-takeaway-container-with-lid"];

export const allProducts: Product[] = data.groups.map((g) => {
  const handle = slug(g.label);
  return {
    handle,
    title: g.label,
    category: g.category,
    range: g.range,
    description: g.description,
    variants: g.variants,
    fill: tinted.includes(handle),
    // files in public/products are named after the product, in the same order
    images: g.images.filter((n) => !hidden.includes(n)).map((_, i) => `/products/${handle}-${i + 1}.webp`),
  };
});

export const parentCategory = data.parentCategory;
export const ranges: Record<string, string> = data.ranges;
export const categories = [...new Set(allProducts.map((p) => p.category))];

export const collections: Record<string, string> = {
  [slug(parentCategory)]: parentCategory,
  ...Object.fromEntries([...categories, ...Object.keys(ranges)].map((c) => [slug(c), c])),
};

export const collectionHref = (category: string) => `/collections/${slug(category)}`;

export const inCollection = (handle: string) =>
  handle === "all" || handle === slug(parentCategory)
    ? allProducts
    : allProducts.filter((p) => slug(p.category) === handle || slug(p.range) === handle);

export const pick = (...handles: string[]) =>
  handles.flatMap((h) => allProducts.find((p) => p.handle === h) ?? []);

export const sizeSummary = (p: Product) =>
  p.variants.length > 1 ? `${p.variants.length} sizes` : `${p.variants[0].size}, ${p.variants[0].depth} deep`;
