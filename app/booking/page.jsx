'use client';
import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { properties } from '@/data/properties';
import styles from './page.module.css';

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const propertyId = searchParams.get('property');
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guestCount = searchParams.get('guests') || '1';
  const property = properties.find(p => p.id === propertyId) || properties[0];
  const [confirmed, setConfirmed] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const nights = checkIn && checkOut ? Math.max(1, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000)) : 3;
  const subtotal = property.price * nights;
  const cleaningFee = Math.round(property.price * 0.15);
  const serviceFee = Math.round(subtotal * 0.12);
  const total = subtotal + cleaningFee + serviceFee;

  const handleBooking = (e) => {
    e.preventDefault();
    const bookings = JSON.parse(localStorage.getItem('sf-bookings') || '[]');
    bookings.push({
      id: 'b' + Date.now(),
      propertyId: property.id,
      checkIn: checkIn || '2025-04-15',
      checkOut: checkOut || '2025-04-18',
      guests: guestCount,
      totalPrice: total,
      status: property.instantBook ? 'confirmed' : 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    });
    localStorage.setItem('sf-bookings', JSON.stringify(bookings));
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className={styles.page}>
        <div className={styles.confirmation}>
          <div className={styles.confirmIcon}>🎉</div>
          <h1>Booking Confirmed!</h1>
          <p>Your reservation at <strong>{property.title}</strong> has been {property.instantBook ? 'confirmed' : 'submitted for review'}.</p>
          <div className={styles.confirmDetails}>
            <div className={styles.confirmRow}><span>Check-in</span><span>{checkIn || 'Apr 15, 2025'}</span></div>
            <div className={styles.confirmRow}><span>Check-out</span><span>{checkOut || 'Apr 18, 2025'}</span></div>
            <div className={styles.confirmRow}><span>Guests</span><span>{guestCount}</span></div>
            <div className={styles.confirmRow}><span>Total</span><span>${total}</span></div>
          </div>
          <div className={styles.confirmActions}>
            <button className="btn btn-primary btn-lg" onClick={() => router.push('/bookings')}>View My Bookings</button>
            <button className="btn btn-secondary btn-lg" onClick={() => router.push('/')}>Back to Home</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Confirm and Pay</h1>
        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.section}>
              <h2>Your Trip</h2>
              <div className={styles.tripDetail}>
                <div><strong>Dates</strong><p>{checkIn || 'Apr 15'} → {checkOut || 'Apr 18'}</p></div>
                <button className={styles.editBtn}>Edit</button>
              </div>
              <div className={styles.tripDetail}>
                <div><strong>Guests</strong><p>{guestCount} guest{guestCount > 1 ? 's' : ''}</p></div>
                <button className={styles.editBtn}>Edit</button>
              </div>
            </div>

            <div className="divider" />

            <div className={styles.section}>
              <h2>Payment Method</h2>
              <form onSubmit={handleBooking} className={styles.paymentForm}>
                <div className={styles.cardIcons}>
                  <span>💳</span> <span style={{fontSize:'var(--font-xs)', color:'var(--text-secondary)'}}>We accept all major cards</span>
                </div>
                <div className={styles.field}>
                  <label>Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className={styles.input} />
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label>Expiry</label>
                    <input type="text" placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} className={styles.input} />
                  </div>
                  <div className={styles.field}>
                    <label>CVV</label>
                    <input type="text" placeholder="123" value={cvv} onChange={(e) => setCvv(e.target.value)} className={styles.input} />
                  </div>
                </div>

                <div className="divider" />

                <div className={styles.cancellation}>
                  <h3>Cancellation policy</h3>
                  <p>{property.cancellationPolicy} cancellation. Free cancellation before check-in.</p>
                </div>

                <button type="submit" className={styles.confirmBtn}>
                  Confirm and Pay · ${total}
                </button>
              </form>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.propertyCard}>
              <img src={property.images[0]} alt={property.title} className={styles.propertyImg} />
              <div className={styles.propertyInfo}>
                <p className={styles.propertyType}>{property.type}</p>
                <h3>{property.title}</h3>
                <div className={styles.propertyRating}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  {property.rating} ({property.reviewCount})
                </div>
              </div>
            </div>
            <div className="divider" />
            <h3>Price Details</h3>
            <div className={styles.priceSummary}>
              <div className={styles.priceRow}><span>${property.price} × {nights} nights</span><span>${subtotal}</span></div>
              <div className={styles.priceRow}><span>Cleaning fee</span><span>${cleaningFee}</span></div>
              <div className={styles.priceRow}><span>Service fee</span><span>${serviceFee}</span></div>
              <div className={`${styles.priceRow} ${styles.priceTotal}`}><span>Total (USD)</span><span>${total}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return <Suspense fallback={<div style={{padding:'2rem',textAlign:'center'}}>Loading...</div>}><BookingContent /></Suspense>;
}
