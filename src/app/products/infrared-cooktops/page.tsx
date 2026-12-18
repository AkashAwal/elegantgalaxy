import type { Metadata } from "next";
import InfraredCooktopsClient from "./InfraredCooktopsClient";

import JsonLd from "@/components/JsonLd";
import { cooktopProductSchema, breadcrumbSchema } from "@/lib/schema";
export const metadata: Metadata = {
  alternates: { canonical: "/products/infrared-cooktops" },
  title: "Infrared Cooktops",
  description:
    "Explore the Elegant Galaxy infrared cooktop - a single burner ceramic glass cooktop that heats faster and safer than gas.",
  openGraph: {
    title:       "Infrared Cooktops",
    description: "Single burner infrared cooktop with a ceramic glass surface.",
    type:        "website",
  },
};

export default function InfraredCooktopsPage() {
  return (
    <>
      <JsonLd data={cooktopProductSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Infrared Cooktops", path: "/products/infrared-cooktops" }])} />
      <InfraredCooktopsClient />
    </>
  );
}
