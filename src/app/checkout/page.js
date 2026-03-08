'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getFlowerById } from '@/lib/data';
import { useSearchParams } from 'next/navigation';
import { Plus } from 'lucide-react';
import styles from './page.module.css';

export default function Checkout() {
  const [qty, setQty] = useState(1);
  const searchParams = useSearchParams();
  const rawId = searchParams?.get('id');
  const [cartItem, setCartItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCart() {
      // Default fallback to ID 1 if no query param
      const id = rawId || '1'; 
      const item = await getFlowerById(id);
      
      if (item) {
        setCartItem(item);
      } else {
        // Safe fallback if that ID fails
        setCartItem({
          commonName: 'Botanical Specimen',
          latinName: 'Specimen ignotus',
          price: 120,
          images: ['https://images.unsplash.com/photo-1548811902-861c8a1fe485?q=80&w=400']
        });
      }
      setLoading(false);
    }
    fetchCart();
  }, [rawId]);

  const handleConfirm = (e) => {
    e.preventDefault();
    alert('Order confirmed! In a real app, this would route to a success screen or Stripe checkout.');
  };

  const builders = [
    { name: 'White Freesia', price: 12 },
    { name: 'Eucalyptus', price: 8 },
    { name: 'Peony Stems', price: 25 },
    { name: 'Silk Ribbon', price: 15 },
    { name: 'Glass Vase', price: 45 },
  ];

  if (loading || !cartItem) {
    return <div className={styles.container} style={{textAlign: 'center', paddingTop: '100px', fontFamily: 'var(--font-mono)'}}>Loading checkout...</div>;
  }

  return (
    <>
      <div className={styles.container}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Complete Purchase
        </motion.h1>

        <motion.section 
          className={styles.section}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className={styles.sectionTitle}>Cart Summary</h2>
          <div className={styles.cartCard}>
            <img src={cartItem.images[0]} alt={cartItem.commonName} className={styles.cartImage} />
            <div className={styles.cartInfo}>
              <div className={styles.cartName}>{cartItem.commonName}</div>
              <div className={styles.cartLatin}>{cartItem.latinName}</div>
            </div>
            <div className={styles.quantityControl}>
              <button className={styles.qtyBtn} onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '14px' }}>{qty}</span>
              <button className={styles.qtyBtn} onClick={() => setQty(qty + 1)}>+</button>
            </div>
            <div className={styles.cartPrice}>${(cartItem.price * qty).toFixed(2)}</div>
          </div>
        </motion.section>

        <motion.section 
          className={styles.section}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className={styles.sectionTitle}>Add Complementary Blooms</h2>
          <div className={styles.builderScroll}>
            {builders.map((item, i) => (
              <div key={i} className={`${styles.builderCard} interactive-element`}>
                <Plus className={styles.addIcon} />
                <div className={styles.builderCardName}>{item.name}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-secondary)' }}>+${item.price}</div>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section 
          className={styles.section}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className={styles.sectionTitle}>Delivery Details</h2>
          <form id="checkout-form" onSubmit={handleConfirm}>
            <div className={styles.grid2}>
              <input type="text" placeholder="First Name" required className={styles.input} />
              <input type="text" placeholder="Last Name" required className={styles.input} />
            </div>
            <div className={styles.grid2}>
              <input type="email" placeholder="Email Address" required className={styles.input} style={{ gridColumn: '1 / -1' }} />
            </div>
            <div className={styles.grid2}>
              <input type="text" placeholder="Shipping Address" required className={styles.input} style={{ gridColumn: '1 / -1' }} />
            </div>
            <div className={styles.grid2}>
              <input type="text" placeholder="City" required className={styles.input} />
              <input type="text" placeholder="ZIP Code" required className={styles.input} />
            </div>
            <div className={styles.grid2}>
              <input type="date" required className={styles.input} style={{ gridColumn: '1 / -1' }} />
            </div>
          </form>
        </motion.section>

        <motion.section 
          className={styles.summaryBox}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className={styles.summaryRow}>
            <span>Subtotal</span>
            <span>${(cartItem.price * qty).toFixed(2)}</span>
          </div>
          <div className={styles.summaryRow}>
            <span>Climate-Controlled Delivery</span>
            <span>$45.00</span>
          </div>
          <div className={styles.summaryTotal}>
            <span>Total</span>
            <span style={{ color: 'var(--accent)' }}>${((cartItem.price * qty) + 45).toFixed(2)}</span>
          </div>
        </motion.section>
      </div>

      <div className={styles.stickyFooter}>
        <button form="checkout-form" type="submit" className={`${styles.btnPrimary} interactive-element`}>
          Confirm Order
        </button>
      </div>
    </>
  );
}
