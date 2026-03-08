import { getFlowerById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Leaf, Sun, Droplets, FlaskConical, Bug } from 'lucide-react';
import styles from './page.module.css';

// Currently we can't easily pre-generate all possible Perenual IDs, so we'll rely on SSR for this page.
// In a full production app, we might pre-fetch popular ones.

export default async function FlowerDetail({ params }) {
  const flower = await getFlowerById(params.id);

  if (!flower) {
    notFound();
  }

  return (
    <>
      <section className={styles.hero}>
        <img src={flower.images[0]} alt={flower.commonName} className={styles.heroImage} />
        <div className={styles.heroOverlay}>
          <h1 className={styles.title}>{flower.commonName}</h1>
          <h2 className={styles.subtitle}>{flower.latinName}</h2>
        </div>
      </section>

      <div className={styles.container}>
        <aside className={styles.sidebar}>
          <ul className={styles.tocList}>
            <li><a href="#overview" className={`${styles.tocLink} interactive-element`}>01. Overview</a></li>
            <li><a href="#taxonomy" className={`${styles.tocLink} interactive-element`}>02. Taxonomy</a></li>
            <li><a href="#morphology" className={`${styles.tocLink} interactive-element`}>03. Morphology</a></li>
            <li><a href="#ecology" className={`${styles.tocLink} interactive-element`}>04. Ecology & Dist.</a></li>
            <li><a href="#chemistry" className={`${styles.tocLink} interactive-element`}>05. Chemistry</a></li>
            <li><a href="#care" className={`${styles.tocLink} interactive-element`}>06. Care Guide</a></li>
            <li><a href="#purchase" className={`${styles.tocLink} interactive-element`} style={{color: 'var(--accent)'}}>07. Purchase</a></li>
          </ul>
        </aside>

        <main className={styles.content}>
          <section id="overview" className={styles.section}>
            <h3 className={styles.sectionHeader}>Overview</h3>
            <p style={{ fontSize: '18px', lineHeight: 1.8, marginBottom: 'var(--space-md)' }}>
              {flower.description}
            </p>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ padding: '4px 12px', border: '1px solid var(--border)', borderRadius: '2px', fontSize: '12px', color: 'var(--accent)' }}>Family: {flower.family}</span>
              <span style={{ padding: '4px 12px', border: '1px solid var(--border)', borderRadius: '2px', fontSize: '12px' }}>Origin: {flower.ecology.nativeRegion}</span>
              <span style={{ padding: '4px 12px', border: '1px solid var(--border)', borderRadius: '2px', fontSize: '12px', background: flower.rarity === 'Endangered' ? '#331111' : 'transparent' }}>
                Status: {flower.rarity}
              </span>
            </div>
          </section>

          <section id="taxonomy" className={styles.section}>
            <h3 className={styles.sectionHeader}>Taxonomy Array</h3>
            <table className={styles.table}>
              <tbody>
                {Object.entries(flower.fullTaxonomy).map(([rank, name]) => (
                 name !== '-' && (
                  <tr key={rank}>
                    <th style={{ textTransform: 'capitalize' }}>{rank}</th>
                    <td>{name}</td>
                  </tr>
                 )
                ))}
              </tbody>
            </table>
          </section>

          <section id="morphology" className={styles.section}>
            <h3 className={styles.sectionHeader}>Morphological Anatomy</h3>
            <table className={styles.table}>
              <tbody>
                <tr><th>Petal Structure</th><td>{flower.morphology.petals}</td></tr>
                <tr><th>Stamen Count</th><td>{flower.morphology.stamenCount}</td></tr>
                <tr><th>Life Cycle Type</th><td>{flower.morphology.type}</td></tr>
                <tr><th>Stem & Growth</th><td>{flower.morphology.stemType}</td></tr>
                <tr><th>Leaf Arrangement</th><td>{flower.morphology.leafArrangement}</td></tr>
                <tr><th>Average Height</th><td>{flower.morphology.heightRange}</td></tr>
              </tbody>
            </table>
          </section>

          <section id="ecology" className={styles.section}>
            <h3 className={styles.sectionHeader}>Ecology & Distribution</h3>
            <div className={styles.cardGrid}>
              <div className={styles.careCard}>
                <div className={styles.careCardTitle}>Native Region</div>
                <div className={styles.careCardValue}>{flower.ecology.nativeRegion}</div>
              </div>
              <div className={styles.careCard}>
                <div className={styles.careCardTitle}>Attracts</div>
                <div className={styles.careCardValue}>{flower.ecology.pollinators}</div>
              </div>
              <div className={styles.careCard}>
                <div className={styles.careCardTitle}>Hardiness Zones</div>
                <div className={styles.careCardValue}>Zone {flower.ecology.hardinessZone}</div>
              </div>
            </div>
          </section>

          <section id="chemistry" className={styles.section}>
            <h3 className={styles.sectionHeader}>Chemical Composition (Simulated)</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Compound</th>
                  <th>Formula</th>
                  <th>Concen.</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {flower.chemicalCompounds.map((comp, i) => (
                  <tr key={i}>
                    <td>{comp.name}</td>
                    <td style={{ color: 'var(--accent)' }}>{comp.formula}</td>
                    <td>{comp.concentration}</td>
                    <td>{comp.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section id="care" className={styles.section}>
            <h3 className={styles.sectionHeader}>Cultivation & Care</h3>
            <div className={styles.cardGrid}>
              <div className={styles.careCard}>
                <Droplets size={16} color="var(--accent)" style={{ marginBottom: '8px' }}/>
                <div className={styles.careCardTitle}>Watering</div>
                <div className={styles.careCardValue}>{flower.careGuide.watering}</div>
              </div>
              <div className={styles.careCard}>
                <Sun size={16} color="var(--accent)" style={{ marginBottom: '8px' }}/>
                <div className={styles.careCardTitle}>Sunlight</div>
                <div className={styles.careCardValue}>{flower.careGuide.sunlight}</div>
              </div>
              <div className={styles.careCard}>
                <FlaskConical size={16} color="var(--accent)" style={{ marginBottom: '8px' }}/>
                <div className={styles.careCardTitle}>Soil</div>
                <div className={styles.careCardValue}>{flower.careGuide.soil}</div>
              </div>
              <div className={styles.careCard}>
                <Leaf size={16} color="var(--accent)" style={{ marginBottom: '8px' }}/>
                <div className={styles.careCardTitle}>Fertilizer</div>
                <div className={styles.careCardValue}>{flower.careGuide.fertilizer}</div>
              </div>
              <div className={styles.careCard}>
                <Bug size={16} color="var(--accent)" style={{ marginBottom: '8px' }}/>
                <div className={styles.careCardTitle}>Pests</div>
                <div className={styles.careCardValue}>{flower.careGuide.commonPests.join(", ")}</div>
              </div>
            </div>
          </section>

          <section id="purchase" className={styles.section}>
            <div className={styles.purchaseSection}>
              <div>
                <h3 className={styles.sectionHeader} style={{ border: 'none', padding: 0 }}>Acquire Specimen</h3>
                <div className={styles.price}>${flower.price.toFixed(2)}</div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Includes secure climate-controlled shipping.
                </p>
              </div>
              <Link href={`/checkout?id=${flower.id}`} className={`${styles.btnPrimary} interactive-element`}>
                Add to Cart
              </Link>
            </div>
          </section>

          <section id="photos" className={styles.section}>
            <h3 className={styles.sectionHeader}>Community Archive</h3>
            <div className={styles.communityPhotos}>
              {flower.communityPhotos.map((photo, i) => (
                <div key={i} className={styles.photoWrapper}>
                  <img src={photo.url} alt={`Community submission ${i}`} />
                  <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(0,0,0,0.8)', padding: '2px 6px', fontSize: '10px', borderRadius: '2px' }}>
                    @{photo.uploader}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
