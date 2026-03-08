import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';
import FlowerCard from '@/components/FlowerCard';
import { getFeaturedFlowers } from '@/lib/data';

export default async function Home() {
  const featuredFlowers = await getFeaturedFlowers();

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <div className={styles.tagline}>
            EST. 2025 · BOTANICAL ARCHIVE
          </div>
          <h1 className={styles.title}>
            Every Petal<br />Tells A Story.
          </h1>
          <p className={styles.subtext}>
            Deep science. Rare beauty. Built for those who look closer. Explore the world's most fascinating specimens through a high-fidelity botanical lens.
          </p>
          <div className={styles.buttonRow}>
            <Link href="/catalog" className={`${styles.btnPrimary} interactive-element`}>
              Explore Flowers
            </Link>
            <Link href="/archive" className={`${styles.btnSecondary} interactive-element`}>
              Browse Community
            </Link>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.heroImageWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1548811902-861c8a1fe485?q=80&w=1200" 
              alt="Rare dark rose" 
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      <div className={styles.marquee}>
        <div className={styles.marqueeContent}>
          ROSA · ORCHIDACEAE · TULIPA · HELIANTHUS · LAVANDULA · MAGNOLIA · NYMPHAEA · EPIDENDRUM · PEONY · ANTHURIUM · 
          ROSA · ORCHIDACEAE · TULIPA · HELIANTHUS · LAVANDULA · MAGNOLIA · NYMPHAEA · EPIDENDRUM · PEONY · ANTHURIUM · 
        </div>
      </div>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Specimens</h2>
          <Link href="/catalog" className={`${styles.sectionLink} interactive-element`}>
            Explore Catalog &rarr;
          </Link>
        </div>
        <div className={styles.grid3}>
          {featuredFlowers.map((flower) => (
            <div key={flower.id}>
              <FlowerCard flower={flower} />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Community Picks</h2>
          <Link href="/archive" className={`${styles.sectionLink} interactive-element`}>
            See All Photos &rarr;
          </Link>
        </div>
        <div className={styles.masonry}>
          {[
            "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?q=80&w=600",
            "https://images.unsplash.com/photo-1507290439931-a861cfda6017?q=80&w=600",
            "https://images.unsplash.com/photo-1546853020-caa2b629e847?q=80&w=600",
            "https://images.unsplash.com/photo-1490750967868-88cb4ecc1073?q=80&w=600",
            "https://images.unsplash.com/photo-1508898114387-9bb19ca0523e?q=80&w=600"
          ].map((url, i) => (
            <div key={i} className={styles.masonryItem}>
              <img src={url} alt={`Community photo ${i+1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaBanner}>
        <h2 className={styles.ctaTitle}>The world's rarest blooms, catalogued.</h2>
        <Link href="/catalog" className={`${styles.btnPrimary} interactive-element`}>
          Start Exploring
        </Link>
      </section>
    </>
  );
}
