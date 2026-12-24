import type { Metadata } from "next";
import { products } from "@/data/products";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: { images: product.image },
  };
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return children;
}
