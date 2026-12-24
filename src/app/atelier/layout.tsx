import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Atelier",
  description: "Sampling, finishing and export packing of handbags, jewellery and home furnishings at the Reva Creation atelier.",
  alternates: { canonical: "/atelier" },
};

export default function AtelierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
