import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MODELS } from "@/data/air-coolers";
import CoolerDetailClient from "./CoolerDetailClient";

import JsonLd from "@/components/JsonLd";
import { coolerProductSchema, breadcrumbSchema } from "@/lib/schema";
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
    title:       `${model.name} Air Cooler`,
    description: `Elegant Galaxy ${model.name} - available in ${model.capacities.map((c) => `${c}L`).join(", ")}.`,
    alternates:  { canonical: `/products/air-coolers/${id}` },
  };
}

export default async function CoolerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const model  = MODELS.find((m) => m.id === id);
  if (!model) notFound();

  return (
    <>
      <JsonLd data={coolerProductSchema(model)} />
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Air Coolers", path: "/products/air-coolers" }, { name: `${model.name} Air Cooler`, path: `/products/air-coolers/${model.id}` }])} />
      <CoolerDetailClient model={model} />
    </>
  );
}
