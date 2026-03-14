'use client';
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { properties } from '@/data/properties';
import { useWishlist } from '@/components/WishlistProvider';
import { useAuth } from '@/components/AuthProvider';
import styles from './page.module.css';

export default function PropertyPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const property = properties.find(p => p.id === params.id);
  const [lightbox, setLightbox] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);

  if (!property) return <div className={styles.notFound}><h2>Property not found</h2><Link href="/">← Back to home</Link></div>;

  const wishlisted = isWishlisted(property.id);
  const nights = checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000)) : 3;
  const subtotal = property.price * nights;
  const serviceFee = Math.round(subtotal * 0.12);
  const cleaningFee = Math.round(property.price * 0.15);
  const total = subtotal + serviceFee + cleaningFee;

  const amenityIcons = {
    'Wifi': '📶', 'Pool': '🏊', 'Kitchen': '🍳', 'Free parking': '🅿️', 'Air conditioning': '❄️',
    'Hot tub': '♨️', 'Fireplace': '🔥', 'TV': '📺', 'Washer': '👕', 'Dryer': '💨',
    'Gym': '💪', 'Beach access': '🏖️', 'Ocean view': '🌊', 'Mountain view': '⛰️', 'City view': '🏙️',
    'Garden': '🌿', 'Deck': '🪵', 'Balcony': '🏠', 'Elevator': '🛗', 'Doorman': '🚪',
    'Heating': '🌡️', 'Coffee maker': '☕', 'BBQ': '🔥', 'Bicycles': '🚲', 'Kayak': '🛶',
    'Sauna': '🧖', 'Terrace': '🏡', 'Library': '📚', 'Snorkeling': '🤿', 'Yoga deck': '🧘',
    'Wine cellar': '🍷', 'Vineyard': '🍇', 'Boot warmer': '🥾', 'Ski-in/ski-out': '⛷️',
    'Glass floor': '✨', 'Jacuzzi': '💦', 'Room service': '🛎️', 'Private deck': '🌅',
    'Breakfast included': '🥐', 'Outdoor shower': '🚿', 'Fire pit': '🔥', 'Stargazing deck': '🌌',
    'Hammock': '🏝️', 'Desert view': '🏜️', 'Tea room': '🍵', 'Tatami rooms': '🎎',
    'Rice field view': '🌾', 'Bicycle': '🚲', 'Lake access': '🌊', 'Countryside view': '🌄',
    'Highland view': '🏴', 'Whisky bar': '🥃', 'Wine': '🍷', 'Eiffel Tower view': '🗼',
    'Ski-in/ski-out': '⛷️', 'Sunset view': '🌅',
  };

  return (
    <div className={styles.page}>
      {/* Image Gallery */}
      <div className={styles.gallery}>
        <button className={styles.galleryMain} onClick={() => { setLightboxIdx(0); setLightbox(true); }}>
          <img src={property.images[0]} alt={property.title} />
        </button>
        <div className={styles.galleryGrid}>
          {property.images.slice(1, 5).map((img, i) => (
            <button key={i} className={styles.galleryItem} onClick={() => { setLightboxIdx(i + 1); setLightbox(true); }}>
              <img src={img} alt={`${property.title} ${i + 2}`} />
            </button>
          ))}
        </div>
        <button className={styles.showPhotos} onClick={() => { setLightboxIdx(0); setLightbox(true); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
          Show all photos
        </button>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(false)}>
          <button className={styles.lightboxClose} onClick={() => setLightbox(false)}>✕</button>
          <button className={styles.lightboxNav} style={{ left: 20 }} onClick={(e) => { e.stopPropagation(); setLightboxIdx((lightboxIdx - 1 + property.images.length) % property.images.length); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <img src={property.images[lightboxIdx]} alt="" className={styles.lightboxImg} onClick={(e) => e.stopPropagation()} />
          <button className={styles.lightboxNav} style={{ right: 20 }} onClick={(e) => { e.stopPropagation(); setLightboxIdx((lightboxIdx + 1) % property.images.length); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <div className={styles.lightboxCount}>{lightboxIdx + 1} / {property.images.length}</div>
        </div>
      )}

      <div className={styles.container}>
        <div className={styles.layout}>
          {/* Left Content */}
          <div className={styles.main}>
            <div className={styles.titleSection}>
              <h1 className={styles.title}>{property.title}</h1>
              <div className={styles.meta}>
                <span className={styles.rating}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  {property.rating} · {property.reviewCount} reviews
                </span>
                <span>·</span>
                {property.superhost && <><span className="badge badge-primary">Superhost</span><span>·</span></>}
                <span>{property.location}</span>
              </div>
              <div className={styles.actions}>
                <button className={styles.actionBtn}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13"/></svg>
                  Share
                </button>
                <button className={styles.actionBtn} onClick={() => toggleWishlist(property.id)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={wishlisted ? '#FF385C' : 'none'} stroke={wishlisted ? '#FF385C' : 'currentColor'} strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  {wishlisted ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            <div className="divider" />

            {/* Property Info */}
            <div className={styles.infoRow}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🏠</span>
                <div>
                  <strong>{property.type}</strong>
                  <small>{property.guests} guests · {property.bedrooms} bedrooms · {property.beds} beds · {property.bathrooms} bath</small>
                </div>
              </div>
            </div>

            <div className="divider" />

            {/* Host */}
            <div className={styles.hostSection}>
              <img src={property.host.avatar} alt={property.host.name} className={styles.hostAvatar} />
              <div>
                <h3>Hosted by {property.host.name}</h3>
                <p className={styles.hostMeta}>
                  {property.host.superhost && 'Superhost · '}
                  Joined in {property.host.joinDate} · {property.host.responseRate}% response rate
                </p>
              </div>
            </div>

            <div className="divider" />

            {/* Description */}
            <div className={styles.descSection}>
              <h2>About this place</h2>
              <p className={styles.description}>{property.description}</p>
            </div>

            <div className="divider" />

            {/* Amenities */}
            <div className={styles.amenitiesSection}>
              <h2>What this place offers</h2>
              <div className={styles.amenitiesGrid}>
                {(showAllAmenities ? property.amenities : property.amenities.slice(0, 8)).map(amenity => (
                  <div key={amenity} className={styles.amenityItem}>
                    <span className={styles.amenityIcon}>{amenityIcons[amenity] || '✨'}</span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
              {property.amenities.length > 8 && (
                <button className="btn btn-secondary" onClick={() => setShowAllAmenities(!showAllAmenities)}>
                  {showAllAmenities ? 'Show less' : `Show all ${property.amenities.length} amenities`}
                </button>
              )}
            </div>

            <div className="divider" />

            {/* Reviews */}
            <div className={styles.reviewsSection}>
              <h2>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{verticalAlign: 'middle', marginRight: 6}}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                {property.rating} · {property.reviewCount} reviews
              </h2>
              <div className={styles.reviewsGrid}>
                {(showAllReviews ? property.reviews : property.reviews.slice(0, 4)).map(review => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <img src={review.avatar} alt={review.user} className={styles.reviewAvatar} />
                      <div>
                        <strong>{review.user}</strong>
                        <small>{review.date}</small>
                      </div>
                      <div className={styles.reviewStars}>{'★'.repeat(review.rating)}</div>
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                  </div>
                ))}
              </div>
              {property.reviews.length > 4 && (
                <button className="btn btn-secondary" onClick={() => setShowAllReviews(!showAllReviews)}>
                  {showAllReviews ? 'Show less' : `Show all ${property.reviewCount} reviews`}
                </button>
              )}
            </div>
          </div>

          {/* Booking Widget */}
          <aside className={styles.bookingWidget}>
            <div className={styles.bookingCard}>
              <div className={styles.bookingPrice}>
                <span className={styles.priceAmount}>${property.price}</span>
                <span className={styles.priceNight}> / night</span>
              </div>

              <div className={styles.bookingRating}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                {property.rating} · {property.reviewCount} reviews
              </div>

              <div className={styles.bookingDates}>
                <div className={styles.dateField}>
                  <label>CHECK-IN</label>
                  <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
                </div>
                <div className={styles.dateField}>
                  <label>CHECK-OUT</label>
                  <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
                </div>
              </div>

              <div className={styles.guestField}>
                <label>GUESTS</label>
                <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                  {Array.from({length: property.guests}, (_, i) => (
                    <option key={i+1} value={i+1}>{i+1} guest{i > 0 ? 's' : ''}</option>
                  ))}
                </select>
              </div>

              <button className={styles.reserveBtn} onClick={() => router.push(`/booking?property=${property.id}&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}`)}>
                {property.instantBook ? 'Reserve' : 'Request to Book'}
              </button>

              <p className={styles.bookingNote}>You won&apos;t be charged yet</p>

              <div className={styles.priceSummary}>
                <div className={styles.priceRow}>
                  <span>${property.price} × {nights} nights</span>
                  <span>${subtotal}</span>
                </div>
                <div className={styles.priceRow}>
                  <span>Cleaning fee</span>
                  <span>${cleaningFee}</span>
                </div>
                <div className={styles.priceRow}>
                  <span>Service fee</span>
                  <span>${serviceFee}</span>
                </div>
                <div className={`${styles.priceRow} ${styles.priceTotal}`}>
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
