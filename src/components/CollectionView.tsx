import { CatalogBrowser } from "@/components/CatalogBrowser";
import { SampleBanner } from "@/components/home/sections";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/ui";
import { inCollection, ranges } from "@/lib/catalog";
import { itemList } from "@/lib/schema";

/** A listing page: all products, one category or one range. */
export function CollectionView({ handle, title, path }: { handle: string; title: string; path: string }) {
  const products = inCollection(handle);
  return (
    <>
      <JsonLd data={itemList(title, path, products)} />
      <div className="wrap">
        <Breadcrumbs items={path === "/products" ? [{ label: title }] : [{ label: "Products", href: "/products" }, { label: title }]} />
        <h1 className="h-page mt-5 mb-8">{title}</h1>
        {ranges[title] && <p className="-mt-4 mb-8">{ranges[title]}</p>}
        <CatalogBrowser key={handle} products={products} />
      </div>
      <SampleBanner />
    </>
  );
}
