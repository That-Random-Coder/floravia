import Link from 'next/link';
import FlowerCard from '@/components/FlowerCard';
import styles from './page.module.css';
import { getAllFlowers } from '@/lib/data';

export default async function Catalog({ searchParams }) {
  const query = searchParams?.q || '';
  const page = Number(searchParams?.page) || 1;
  const sortOrder = searchParams?.sort || 'alphabetical';
  
  // Fetch from the Perenual API integration
  const { flowers, currentPage, lastPage } = await getAllFlowers(page, query);

  // Apply sorting client-side equivalent (since Perenual doesn't have native sorting by our specific metrics easily without premium)
  let sortedFlowers = [...flowers];
  if (sortOrder === 'alphabetical') {
    sortedFlowers.sort((a, b) => a.commonName.localeCompare(b.commonName));
  } else if (sortOrder === 'priceAsc') {
    sortedFlowers.sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'priceDesc') {
    sortedFlowers.sort((a, b) => b.price - a.price);
  }

  return (
    <div className={styles.catalogContainer}>
      
      {/* Sidebar Filters */}
      <aside className={styles.sidebar}>
        <div className={styles.eyebrow}>Botanical Catalog</div>
        <h1 className={styles.title} style={{ marginBottom: 'var(--space-xl)' }}>
          Explore<br/>Flowers
        </h1>

        <div className={styles.filterGroup}>
          <div className={styles.filterTitle}>Quick Search</div>
          <form action="/catalog" method="GET" style={{ marginBottom: '1rem' }}>
            <input 
              name="q"
              type="text" 
              placeholder="Search API..." 
              defaultValue={query}
              className={styles.searchBar}
              style={{ marginBottom: 'var(--space-sm)'}}
            />
            {searchParams?.sort && <input type="hidden" name="sort" value={searchParams.sort} />}
            <button type="submit" className={`${styles.filterSelect} interactive-element`} style={{width: '100%', borderRadius: 0}}>Search</button>
          </form>
          {query && (
            <Link href="/catalog" style={{ fontSize: '12px', color: 'var(--accent)'}}>
              Clear Search
            </Link>
          )}
        </div>

        <div className={styles.filterGroup} style={{ opacity: 0.5 }}>
          <div className={styles.filterTitle}>Family Filters <span style={{fontSize:'10px'}}>+</span></div>
          <div style={{fontSize: '12px', color: 'var(--text-secondary)'}}>Available via advanced API queries.</div>
        </div>
      </aside>

      {/* Main Grid */}
      <main className={styles.mainContent}>
        
        <div className={styles.controlsBar}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>
            Page {currentPage} of {lastPage}
          </div>
          <form action="/catalog" method="GET">
            {query && <input type="hidden" name="q" value={query} />}
            <select 
              name="sort"
              className={styles.sortSelect}
              defaultValue={sortOrder}
              onChange={(e) => e.target.form.submit()}
            >
              <option value="alphabetical">Alphabetical A-Z</option>
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
            </select>
          </form>
        </div>

        <div className={styles.grid}>
          {sortedFlowers.map(flower => (
            <div key={flower.id}>
              <FlowerCard flower={flower} />
            </div>
          ))}
        </div>
        
        {sortedFlowers.length === 0 && (
          <div style={{ textAlign: 'center', padding: 'var(--space-2xl)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            No specimens found matching your criteria.
          </div>
        )}

        {/* Pagination Controls */}
        {lastPage > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: 'var(--space-xl)' }}>
            {currentPage > 1 && (
              <Link href={`/catalog?page=${currentPage - 1}${query ? `&q=${query}` : ''}`} className={styles.filterSelect}>
                &larr; Previous
              </Link>
            )}
            {currentPage < lastPage && (
              <Link href={`/catalog?page=${currentPage + 1}${query ? `&q=${query}` : ''}`} className={styles.filterSelect}>
                Next &rarr;
              </Link>
            )}
          </div>
        )}
      </main>

    </div>
  );
}
