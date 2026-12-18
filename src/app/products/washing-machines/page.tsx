import type { Metadata } from "next";
import WashingMachinesClient from "./WashingMachinesClient";

import JsonLd from "@/components/JsonLd";
import { washerProductSchema, breadcrumbSchema } from "@/lib/schema";
export const metadata: Metadata = {
  alternates: { canonical: "/products/washing-machines" },
  title: "Washing Machines",
  description:
    "Explore Elegant Galaxy semi-automatic washing machines - 7kg to 12kg models with heavy wash pulsators and diamond steel drums.",
  openGraph: {
    title:       "Washing Machines",
    description: "Semi-automatic washers built for Indian homes, from 7kg to 12kg.",
    type:        "website",
  },
};

export default function WashingMachinesPage() {
  return (
    <>
      <JsonLd data={washerProductSchema()} />
      <JsonLd data={breadcrumbSchema([{ name: "Products", path: "/products" }, { name: "Washing Machines", path: "/products/washing-machines" }])} />
      <WashingMachinesClient />
    </>
  );
}
