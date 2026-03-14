'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { sampleBookings, properties } from '@/data/properties';
import styles from './page.module.css';

export default function BookingsPage() {
  const [tab, setTab] = useState('upcoming');
  const [bookings, setBookings] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = JSON.parse(localStorage.getItem('sf-bookings') || '[]');
    setBookings([...sampleBookings, ...stored]);
  }, []);

  if (!mounted) return null;

  const getProperty = (id) => properties.find(p => p.id === id);

  const filteredBookings = bookings.filter(b => {
    if (tab === 'upcoming') return b.status === 'confirmed' || b.status === 'pending';
    if (tab === 'past') return b.status === 'completed';
    if (tab === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const statusColors = { confirmed: 'badge-success', pending: 'badge-warning', completed: 'badge-primary', cancelled: 'badge-error' };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>My Bookings</h1>

        <div className="tabs" style={{marginBottom: 'var(--space-8)'}}>
          {['upcoming', 'past', 'cancelled'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {filteredBookings.length > 0 ? (
          <div className={styles.bookingList}>
            {filteredBookings.map(booking => {
              const property = getProperty(booking.propertyId);
              if (!property) return null;
              return (
                <Link href={`/property/${property.id}`} key={booking.id} className={styles.bookingCard}>
                  <img src={property.images[0]} alt={property.title} className={styles.bookingImg} />
                  <div className={styles.bookingInfo}>
                    <div className={styles.bookingTop}>
                      <h3>{property.title}</h3>
                      <span className={`badge ${statusColors[booking.status]}`}>{booking.status}</span>
                    </div>
                    <p className={styles.bookingLocation}>{property.location}</p>
                    <div className={styles.bookingDetails}>
                      <span>📅 {booking.checkIn} → {booking.checkOut}</span>
                      <span>👥 {booking.guests} guests</span>
                      <span className={styles.bookingPrice}>${booking.totalPrice}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📋</div>
            <h3>No {tab} bookings</h3>
            <p>When you book a stay, it will appear here.</p>
            <Link href="/search" className="btn btn-primary" style={{marginTop: '1rem'}}>Explore Stays</Link>
          </div>
        )}
      </div>
    </div>
  );
}
