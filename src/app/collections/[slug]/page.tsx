import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { CollectionPageClient } from "@/components/CollectionPageClient";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection: ORRIS" };
  return {
    title: `${col.navLabel}: ORRIS`,
    description: col.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();
  return <CollectionPageClient collection={collection} />;
}
