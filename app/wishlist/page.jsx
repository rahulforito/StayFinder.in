'use client';
import { useEffect, useState } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/data/properties';
import { useWishlist } from '@/components/WishlistProvider';
import styles from './page.module.css';

export default function WishlistPage() {
  const { wishlist } = useWishlist();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const saved = properties.filter(p => wishlist.includes(p.id));

  if (!mounted) return null;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Wishlist</h1>
        <p className={styles.subtitle}>{saved.length} saved {saved.length === 1 ? 'property' : 'properties'}</p>

        {saved.length > 0 ? (
          <div className={styles.grid}>
            {saved.map((p, i) => <PropertyCard key={p.id} property={p} index={i} />)}
          </div>
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>❤️</div>
            <h2>Your wishlist is empty</h2>
            <p>Start exploring and save the places you love!</p>
            <a href="/search" className="btn btn-primary btn-lg" style={{marginTop: '1rem'}}>Explore Stays</a>
          </div>
        )}
      </div>
    </div>
  );
}
