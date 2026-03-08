'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllFlowers } from '@/lib/data';
import { Plus, Download, X } from 'lucide-react';
import styles from './page.module.css';

export default function CommunityArchive() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterSpecies, setFilterSpecies] = useState('All');
  const [allFlowers, setAllFlowers] = useState([]);

  // Fetch some initial flowers just to populate the select dropdown for the modal
  useEffect(() => {
    async function load() {
      const res = await getAllFlowers(1);
      setAllFlowers(res.flowers);
    }
    load();
  }, []);

  // Generate synthetic photos based on the fetched flowers Since Perenual doesn't provide them
  const allPhotos = useMemo(() => {
    let photos = [];
    allFlowers.forEach(flower => {
      // Create 2 synthetic photos per flower
      photos.push(
        { url: `https://images.unsplash.com/photo-${Math.floor(Math.random()*900000)+100000}?auto=format&fit=crop&q=80&w=400`, uploader: `user_${flower.id.substring(0,4)}`, downloads: Math.floor(Math.random() * 500), flowerId: flower.id, flowerName: flower.commonName, latinName: flower.latinName },
        { url: `https://images.unsplash.com/photo-${Math.floor(Math.random()*900000)+100000}?auto=format&fit=crop&q=80&w=400`, uploader: `botanist_${Math.floor(Math.random() * 100)}`, downloads: Math.floor(Math.random() * 500), flowerId: flower.id, flowerName: flower.commonName, latinName: flower.latinName }
      );
    });
    return photos.sort((a, b) => b.downloads - a.downloads);
  }, [allFlowers]);

  const filteredPhotos = useMemo(() => {
    if (filterSpecies === 'All') return allPhotos;
    return allPhotos.filter(p => p.flowerId === filterSpecies);
  }, [filterSpecies, allPhotos]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.eyebrow}>Community Archive</div>
        <h1 className={styles.title}>Botanical Perspectives</h1>
      </header>

      <div className={styles.filterBar}>
        <select 
          className={styles.filterSelect}
          value={filterSpecies}
          onChange={(e) => setFilterSpecies(e.target.value)}
        >
          <option value="All">All Species</option>
          {allFlowers.map(f => (
            <option key={f.id} value={f.id}>{f.commonName}</option>
          ))}
        </select>
        <select className={styles.filterSelect}>
          <option>Sort by: Most Downloaded</option>
          <option>Sort by: Newest</option>
        </select>
      </div>

      <div className={styles.masonry}>
        {filteredPhotos.map((photo, i) => (
          <motion.div 
            key={`${photo.url}-${i}`} 
            className={styles.masonryItem}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            {/* Using a placeholder service since random unsplash IDs break often without a valid query */}
            <img src={`https://picsum.photos/seed/${photo.flowerName.replace(/\s/g,'')}${i}/400/${400 + (i%3)*100}`} alt={photo.flowerName} className={styles.masonryImage} loading="lazy" />
            <div className={styles.masonryOverlay}>
              <div>
                <div className={styles.uploader}>@{photo.uploader}</div>
                <div className={styles.tag}>{photo.latinName}</div>
              </div>
              <button className={`${styles.downloadBtn} interactive-element`} title="Download">
                <Download size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action Button */}
      <button 
        className={`${styles.fab} interactive-element`}
        onClick={() => setIsModalOpen(true)}
        aria-label="Upload Photo"
      >
        <Plus size={24} />
      </button>

      {/* Upload Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className={styles.modalBackdrop}>
            <motion.div 
              className={styles.modalContent}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
            >
              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>Submit Specimen</h2>
                <button className={`${styles.closeBtn} interactive-element`} onClick={() => setIsModalOpen(false)}>
                  <X size={24} />
                </button>
              </div>

              <div className={styles.dropzone}>
                <div className={styles.dropzoneText}>
                  Drag & drop your high-resolution photograph here<br/>
                  <span style={{ fontSize: '11px', opacity: 0.5 }}>(JPEG, PNG, RAW. Max 20MB)</span>
                </div>
              </div>

              <div className={styles.formGroup}>
                <select className={styles.select} defaultValue="">
                  <option value="" disabled>Search by common or Latin name...</option>
                  {allFlowers.map(f => (
                    <option key={f.id} value={f.id}>{f.commonName} ({f.latinName})</option>
                  ))}
                </select>
              </div>

              <div className={styles.formGroup}>
                <textarea 
                  className={styles.textarea} 
                  placeholder="Capture details (location, camera settings, thoughts)..."
                ></textarea>
              </div>

              <div className={styles.modalActions}>
                <button className={styles.btnGhost} onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button className={`${styles.btnPrimary} interactive-element`} onClick={() => setIsModalOpen(false)}>
                  Submit to Archive
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
