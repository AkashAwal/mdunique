import * as schema from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductRow } from "@/components/home/sections";
import { ProductView } from "@/components/ProductView";
import { Breadcrumbs } from "@/components/ui";
import { allProducts, collectionHref } from "@/lib/catalog";

type Props = { params: Promise<{ handle: string }> };

const find = async (params: Props["params"]) => {
  const { handle } = await params;
  return allProducts.find((p) => p.handle === handle);
};

export function generateStaticParams() {
  return allProducts.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return p ? { title: p.title, alternates: { canonical: `/products/${p.handle}` }, description: p.description.split(". ")[0].replace(/\.$/, "") + "." } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = await find(params);
  if (!product) notFound();
  const others = allProducts.filter((p) => p.handle !== product.handle);
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 8);
  return (
    <>
      <JsonLd data={schema.product(product)} />
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: product.category, href: collectionHref(product.category) }, { label: product.title }]} />
        <div className="pt-6"><ProductView key={product.handle} product={product} /></div>
      </div>
      <ProductRow title="You may also like" products={related} />
    </>
  );
}
