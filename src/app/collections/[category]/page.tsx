"use client";

import Image from "next/image";
import { use, useState, useEffect, useRef } from "react";
import Link from "next/link";
import styles from "./category.module.css";
import { products } from "@/data/products";

const categoryConfig: Record<string, any> = {
  "fashion-jewellery": {
    title: "Fashion Jewellery",
    line1: "Statement lines and everyday pieces.",
    line2: "Hand-finished · Solid gold & beads",
    chips: ["All", "Statement Necklaces", "Beaded Earrings", "Bracelets & Cuffs", "Headbands"],
  },
  "handbags-accessories": {
    title: "Handbags & Accessories",
    line1: "Exquisite designs, handcrafted with precision.",
    line2: "Premium materials · Atelier made",
    chips: ["All", "Beaded Purses", "Envelope Clutches", "Totes & Sling Bags", "Keychains"],
  },
  "home-furnishings": {
    title: "Home Furnishings",
    line1: "Curated accents for your living space.",
    line2: "Textured finishes · Artisanal",
    chips: ["All", "Cushion Covers", "Table Runners", "Curated Accents", "Artisanal Decor"],
  }
};

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = use(params);
  const [activeChip, setActiveChip] = useState("All");
  const [sortBy, setSortBy] = useState("Featured");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  
  // We don't have deeply typed dummy data for the chips yet, so we'll just filter by category initially
  const filteredProducts = products.filter((p) => {
    const pCat = p.category.toLowerCase();
    const urlCat = category.toLowerCase();
    
    // Check if the current product matches the selected subcategory (activeChip)
    let matchesChip = true;
    if (activeChip !== "All") {
      matchesChip = p.subCategory === activeChip;
    }

    if (urlCat === "handbags-accessories") return pCat === "handbags & accessories" && matchesChip;
    if (urlCat === "fashion-jewellery") return pCat === "fashion jewellery" && matchesChip;
    if (urlCat === "home-furnishings") return pCat === "home furnishings" && matchesChip;
    
    return pCat === urlCat && matchesChip;
  });

  let sortedProducts = [...filteredProducts];
  if (sortBy === "Price: Low to High") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === "Price: High to Low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  const config = categoryConfig[category] || {
    title: category,
    line1: "Curated selection.",
    line2: "Solid gold · Atelier made",
    chips: ["All"],
  };

  const count = filteredProducts.length;
  const isEditState = count <= 1;

  // Determine which smart grid layout to use
  let gridClass = styles.grid3;
  if (count === 1) gridClass = styles.grid1;
  else if (count === 2) gridClass = styles.grid2;

  return (
    <main className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <h1>{isEditState ? `${config.title} Edit` : config.title}</h1>
        <div className={styles.headerCopy}>
          {config.line1}
          <span>{config.line2} · {count} {count === 1 ? "piece" : "pieces"}</span>
        </div>
      </header>

      {/* Thin Shop Bar */}
      <div className={styles.shopBar}>
        <div className={styles.shopChips}>
          {config.chips.map((chip: string, i: number) => (
            <div key={chip} style={{ display: "flex", alignItems: "center", gap: "24px" }}>
              <button
                className={activeChip === chip ? styles.active : ""}
                onClick={() => setActiveChip(chip)}
              >
                {chip}
              </button>
              {i < config.chips.length - 1 && <span>·</span>}
            </div>
          ))}
        </div>
        <div className={styles.shopRight}>
          <div ref={sortRef} className={styles.sortSelect} onClick={() => setIsSortOpen(!isSortOpen)} style={{ position: "relative", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
            Sort: {sortBy}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14" style={{ transform: isSortOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
              <path d="M6 9l6 6 6-6" />
            </svg>
            <div style={{ 
              position: "absolute", 
              top: "100%", 
              right: 0, 
              backgroundColor: "#FDFBF7", 
              border: "1px solid rgba(0,0,0,0.05)", 
              borderRadius: "8px", 
              boxShadow: "0 10px 25px rgba(0,0,0,0.08)", 
              zIndex: 100, 
              minWidth: "200px", 
              marginTop: "12px", 
              padding: "8px 0",
              overflow: "hidden",
              opacity: isSortOpen ? 1 : 0,
              visibility: isSortOpen ? "visible" : "hidden",
              transform: isSortOpen ? "translateY(0) scale(1)" : "translateY(-10px) scale(0.95)",
              transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
              transformOrigin: "top right"
            }}>
              {["Featured", "Price: Low to High", "Price: High to Low"].map((option) => (
                <div
                  key={option}
                  onClick={(e) => { e.stopPropagation(); setSortBy(option); setIsSortOpen(false); }}
                  style={{ 
                    padding: "12px 16px", 
                    cursor: "pointer", 
                    color: sortBy === option ? "#111" : "#666", 
                    fontWeight: sortBy === option ? "500" : "400",
                    fontSize: "14px",
                    transition: "all 0.2s ease"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#F3EFE6";
                    e.currentTarget.style.color = "#111";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = sortBy === option ? "#111" : "#666";
                  }}
                >
                  {option}
                </div>
              ))}
            </div>
          </div>
          <span>{count} {count === 1 ? "piece" : "pieces"}</span>
        </div>
      </div>

      {/* Smart Grid */}
      <div className={styles.gridWrapper}>
        <div className={gridClass}>
          {sortedProducts.map((product) => (
            <Link href={`/products/${product.id}`} key={product.id} className={styles.card}>
              <Image src={product.image} alt={product.name} width={800} height={1000} sizes="(max-width: 768px) 85vw, 33vw" />
              {product.badge && (
                <div className={styles.badge}>
                  {product.badge}
                </div>
              )}
              <div className={styles.cardMeta}>
                <div>
                  <h3>{product.name}</h3>
                  <span className={styles.cardMetal}>{product.metal}</span>
                </div>
                <div className={styles.cardPrice}>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State Link */}
        {isEditState && (
          <div className={styles.emptyState}>
            <p>Looking for something specific?</p>
            <Link href="/atelier">
              Enquire for a custom piece →
            </Link>
          </div>
        )}
      </div>

      {/* Atelier Block (Trust Strip reused) */}
      <section className={styles.trustStrip}>
        <div className={styles.trustItem}>
          <div className={styles.trustIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          </div>
          <div className={styles.trustText}>
            <h4>BIS Hallmark</h4>
            <p>100% authentic pure gold</p>
          </div>
        </div>
        <div className={styles.trustItem}>
          <div className={styles.trustIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg>
          </div>
          <div className={styles.trustText}>
            <h4>Certified Diamonds</h4>
            <p>Ethically sourced & graded</p>
          </div>
        </div>
        <div className={styles.trustItem}>
          <div className={styles.trustIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21.5 12H16c-.7 2-2 3-4 3s-3.3-1-4-3H2.5"/><path d="M5.5 5.1L2 12v6c0 1.1.9 2 2 2h16a2 2 0 002-2v-6l-3.4-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.8 1.1z"/></svg>
          </div>
          <div className={styles.trustText}>
            <h4>14-Day Returns</h4>
            <p>Shop with total confidence</p>
          </div>
        </div>
        <div className={styles.trustItem}>
          <div className={styles.trustIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div className={styles.trustText}>
            <h4>By Appointment</h4>
            <p>Visit our Noida Production Unit</p>
          </div>
        </div>
      </section>
    </main>
  );
}
