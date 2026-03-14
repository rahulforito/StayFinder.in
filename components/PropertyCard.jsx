'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useWishlist } from './WishlistProvider';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property, index = 0 }) {
  const [imgIdx, setImgIdx] = useState(0);
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(property.id);

  const nextImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev + 1) % property.images.length);
  };

  const prevImg = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setImgIdx((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(property.id);
  };

  return (
    <Link href={`/property/${property.id}`} className={`${styles.card} animate-fade-in-up`} style={{ animationDelay: `${index * 0.06}s`, animationFillMode: 'both' }}>
      <div className={styles.imageWrapper}>
        <img
          src={property.images[imgIdx]}
          alt={property.title}
          className={styles.image}
          loading="lazy"
        />

        <button className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`} onClick={handleWishlist} aria-label="Toggle wishlist">
          <svg width="24" height="24" viewBox="0 0 24 24" fill={wishlisted ? '#FF385C' : 'rgba(0,0,0,0.5)'} stroke="white" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {property.superhost && (
          <span className={styles.superhostBadge}>Superhost</span>
        )}

        {property.images.length > 1 && (
          <>
            <button className={`${styles.imgNav} ${styles.imgNavLeft}`} onClick={prevImg} aria-label="Previous image">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className={`${styles.imgNav} ${styles.imgNavRight}`} onClick={nextImg} aria-label="Next image">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </>
        )}

        <div className={styles.dots}>
          {property.images.slice(0, 5).map((_, i) => (
            <span key={i} className={`${styles.dot} ${i === imgIdx ? styles.dotActive : ''}`} />
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.topRow}>
          <h3 className={styles.location}>{property.location}</h3>
          <div className={styles.rating}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span>{property.rating}</span>
          </div>
        </div>
        <p className={styles.title}>{property.title}</p>
        <p className={styles.details}>{property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} bath</p>
        <p className={styles.price}>
          <span className={styles.priceAmount}>${property.price}</span>
          <span className={styles.priceNight}> / night</span>
        </p>
      </div>
    </Link>
  );
}
