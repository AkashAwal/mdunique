import type { Metadata } from "next";
import { CollectionView } from "@/components/CollectionView";

export const metadata: Metadata = { title: "All products", alternates: { canonical: "/products" } };

export default function ProductsPage() {
  return <CollectionView handle="all" title="All products" path="/products" />;
}
