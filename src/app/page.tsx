import type { Metadata } from "next";
import { website } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { ExportCards } from "@/components/ExportCards";
import { Hero } from "@/components/home/Hero";
import { Hotspots } from "@/components/home/interactive";
import { ArticleRow, Categories, DuoBanners, IntroBanner, Marquee, PlatesGrid, ProductRow, PromoTiles, Qualities, ReadyToServe, SampleBanner } from "@/components/home/sections";
import { ProductView } from "@/components/ProductView";
import { inCollection, pick } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const popular = pick("5cp-takeaway-meal-tray-with-lid", "8x8-3cp-clamshell", "9cp-meal-tray", "round-plate", "rectangular-takeaway-container-with-lid", "hexa-bowl", "250-ml-glass-with-cup-lid", "6cp-meal-tray");
  const [featured] = pick("5cp-takeaway-meal-tray-with-lid");
  return (
    <>
      <JsonLd data={website} />
      <h1 className="sr-only">{site.name}: bagasse tableware and food packaging</h1>
      <Hero />
      <Categories />
      <ProductRow title="Popular products" products={popular} />
      <PromoTiles />
      <ExportCards />
      <ProductRow title="Clamshell boxes" products={inCollection("clamshell-boxes")} href="/collections/clamshell-boxes" />
      <IntroBanner />
      <Marquee />
      <section className="wrap section"><ProductView product={featured} heading="h2" /></section>
      <DuoBanners />
      <Qualities />
      <ReadyToServe />
      <SampleBanner />
      <PlatesGrid />
      <Hotspots />
      <ArticleRow />
    </>
  );
}
