import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/CollectionView";
import { collections } from "@/lib/catalog";

type Props = { params: Promise<{ handle: string }> };

export function generateStaticParams() {
  return Object.keys(collections).map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  return { title: collections[handle], alternates: { canonical: `/collections/${handle}` } };
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params;
  const title = collections[handle];
  if (!title) notFound();
  return <CollectionView handle={handle} title={title} path={`/collections/${handle}`} />;
}
