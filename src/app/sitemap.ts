import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const base = "https://www.revacreation.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/atelier", "/collections", "/contact", "/gallery",
    "/claims", "/ethics", "/sampling", "/shipping",
    "/collections/fashion-jewellery", "/collections/handbags-accessories", "/collections/home-furnishings",
    ...products.map((p) => `/products/${p.id}`),
  ];
  return paths.map((path) => ({ url: base + path }));
}
