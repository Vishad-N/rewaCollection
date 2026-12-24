import type { Metadata } from "next";

const titles: Record<string, string> = {
  "fashion-jewellery": "Fashion Jewellery",
  "handbags-accessories": "Handbags & Accessories",
  "home-furnishings": "Home Furnishings",
};

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params;
  const title = titles[category];
  if (!title) return {};
  return {
    title,
    description: `Handmade ${title.toLowerCase()} from Reva Creation, developed for retail partners.`,
    alternates: { canonical: `/collections/${category}` },
  };
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
