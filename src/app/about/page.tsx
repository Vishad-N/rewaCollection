import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Our Story",
  description: "How Reva Creation and its women artisans make handbags, jewellery and home furnishings for international retailers.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main className={styles.page}>
      
      {/* 1. Intro */}
      <section className={styles.introSection}>
        <div className={styles.introImage}>
          <Image src="/atelier_embroidery_1789371212302.jpg" alt="Women artisans embroidering in the atelier" width={768} height={1376} sizes="(max-width: 768px) 100vw, 50vw" loading="eager" fetchPriority="high" />
        </div>
        <div className={styles.introContent}>
          <div className={styles.eyebrow}>ABOUT</div>
          <h1 className={styles.title}>Our story</h1>
          <p className={styles.text}>
            Reva Creation was born from a simple yet powerful belief:<br />
            &ldquo;When a woman creates, she doesn&rsquo;t just make a product&mdash;she builds a future.&rdquo;
          </p>
          <p className={styles.text}>
            In many villages of INDIA, women possessed extraordinary skills in stitching, embroidery, weaving, and surface ornamentation&mdash;but lacked access to markets, income stability, and recognition. Reva Creation was founded to bridge this gap.
          </p>
          <p className={styles.text}>
            Starting with small artisan groups and limited resources, we focused on:
          </p>
          <ul className={styles.textList}>
            <li>Skill upgradation</li>
            <li>Design guidance</li>
            <li>Market linkage</li>
            <li>Ethical production practice</li>
          </ul>
        </div>
      </section>

      {/* Mission Banner added to Our Story */}
      <section className={styles.missionBanner}>
        <div className={styles.missionOverlay}>
          <h2 className={styles.missionTitle}>Reva Creation Pvt. Ltd.</h2>
          <p className={styles.missionText}>
            <strong>Reva Creation Pvt. Ltd.</strong> stands as a modern, ethical, quality-driven Indian manufacturer combining global fashion aesthetics with artisan heritage. Our commitment to women empowerment, responsible manufacturing, impeccable craftsmanship, and strong compliance makes us an ideal long-term partner for brands and retailers worldwide. We look forward to building meaningful collaborations and crafting beautiful products for the global market.
          </p>
          <div className={styles.missionDivider}></div>
          <div className={styles.missionContact}>
            <p>+91-9971015252</p>
            <p>info@revacreation.com</p>
          </div>
          <div className={styles.missionDots}>
            <span></span><span></span><span></span>
          </div>
        </div>
      </section>

      {/* 2. Facts row */}
      <section className={`${styles.sectionBlock} ${styles.beigeBg}`}>
        <div className={styles.factsGrid}>
          <div className={styles.factCol}>
            <h3>Since 2001</h3>
            <p>Leadership experience producing for international retail</p>
          </div>
          <div className={styles.factCol}>
            <h3>Women-led production</h3>
            <p>Artisans, designers, finishing under one standard</p>
          </div>
          <div className={styles.factCol}>
            <h3>Export markets</h3>
            <p>UK, Europe, USA, Australia, Asia</p>
          </div>
        </div>
        <div className={styles.mutedLine}>
          Collections have been produced for international retailers including Fatface, Monsoon, Zara, Mango and New Look.
        </div>
      </section>

      {/* 3. What we make */}
      <section className={styles.sectionBlock}>
        <h2 className={styles.sectionTitle}>What we make</h2>
        <div className={styles.categoryGrid}>
          <Link href="/collections/handbags" className={styles.categoryCard}>
            <Image src="/products/t_handbag.webp" alt="" width={1376} height={768} sizes="(max-width: 768px) 100vw, 33vw" />
            <div className={styles.categoryOverlay}>
              <h3>Handbags</h3>
            </div>
          </Link>
          <Link href="/collections/jewellery" className={styles.categoryCard}>
            <Image src="/products/t_fashion.webp" alt="" width={1536} height={2752} sizes="(max-width: 768px) 100vw, 33vw" />
            <div className={styles.categoryOverlay}>
              <h3>Fashion jewellery</h3>
            </div>
          </Link>
          <Link href="/collections/home" className={styles.categoryCard}>
            <Image src="/products/curated_designs.webp" alt="" width={2752} height={1536} sizes="(max-width: 768px) 100vw, 33vw" />
            <div className={styles.categoryOverlay}>
              <h3>Curated Designs</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. How we work */}
      <section className={`${styles.sectionBlock} ${styles.beigeBg}`}>
        <h2 className={styles.sectionTitle}>How we work</h2>
        <div className={styles.processRow}>
          <div className={styles.processStep}>Sample in 10–14 days after a complete brief</div>
          <div className={styles.processStep}>Produce in 4–6 weeks after approval</div>
          <div className={styles.processStep}>Default FOB Delhi</div>
          <div className={styles.processStep}>Min. Order: USD 4000 / EUR 3000 (Trial orders negotiable)</div>
        </div>
      </section>

      {/* 5. Ethics */}
      <section className={styles.sectionBlock}>
        <div className={styles.ethicsContainer}>
          <h2 className={styles.ethicsTitle}>Made with a clear standard</h2>
          <div className={styles.ethicsLine}>
            No child labour <span className={styles.dot}>·</span> Fair wages <span className={styles.dot}>·</span> Safe workplaces <span className={styles.dot}>·</span> Nickel- and lead-free metals <span className={styles.dot}>·</span> Tested to European and American standards
          </div>
        </div>
      </section>

      {/* 6. Close */}
      <section className={`${styles.sectionBlock} ${styles.beigeBg}`}>
        <div className={styles.finalCTA}>
          <h2 className={styles.sectionTitle}>Start with a sample</h2>
          <p className={styles.shortLine}>
            Share a reference or tech pack. Developments stay confidential.
          </p>
          <div className={styles.btnGroup}>
            <Link className={styles.btn} href="/contact">ENQUIRE →</Link>
            <Link className={`${styles.btn} ${styles.btnGhost}`} href="/collections">VIEW COLLECTIONS →</Link>
          </div>
        </div>
      </section>

    </main>
  );
}
