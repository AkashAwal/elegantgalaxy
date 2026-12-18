import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODELS } from "@/data/led-tvs";
import TvDetailClient from "./TvDetailClient";

import JsonLd from "@/components/JsonLd";
import { tvProductSchema, breadcrumbSchema } from "@/lib/schema";
export async function generateStaticParams() {
  return MODELS.map((m) => ({ id: m.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const model  = MODELS.find((m) => m.id === id);
  if (!model) return {};
  return {
    title:       model.platform,
    description: `Elegant Galaxy ${model.platform} - available in ${model.sizes.map((s) => `${s}"`).join(", ")}.`,
    alternates:  { canonical: `/products/led-tvs/${id}` },
  };
}

export default async function TvDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const model  = MODELS.find((m) => m.id === id);
  if (!model) notFound();

  return (
    <>
      <JsonLd data={tvProductSchema(model)} />
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "LED TVs", path: "/products/led-tvs" }, { name: model.platform, path: `/products/led-tvs/${model.id}` }])} />
      <TvDetailClient model={model} />
    </>
  );
}
