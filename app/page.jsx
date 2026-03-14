'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import PropertyCard from '@/components/PropertyCard';
import { properties, categories, trendingDestinations } from '@/data/properties';
import styles from './page.module.css';

export default function HomePage() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchDates, setSearchDates] = useState('');
  const [searchGuests, setSearchGuests] = useState('');

  const filteredProperties = activeCategory === 'all'
    ? properties
    : properties.filter(p => p.category === activeCategory);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLocation) params.set('q', searchLocation);
    if (searchGuests) params.set('guests', searchGuests);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Find your next<br /><span className={styles.heroAccent}>perfect stay</span></h1>
          <p className={styles.heroSubtitle}>Discover unique homes, experiences, and places around the world</p>

          <form className={styles.searchBar} onSubmit={handleSearch}>
            <div className={styles.searchField}>
              <label className={styles.searchLabel}>Where</label>
              <input
                type="text"
                placeholder="Search destinations"
                className={styles.searchInput}
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
            <div className={styles.searchDivider} />
            <div className={styles.searchField}>
              <label className={styles.searchLabel}>Check in - Check out</label>
              <input
                type="text"
                placeholder="Add dates"
                className={styles.searchInput}
                value={searchDates}
                onChange={(e) => setSearchDates(e.target.value)}
              />
            </div>
            <div className={styles.searchDivider} />
            <div className={styles.searchField}>
              <label className={styles.searchLabel}>Guests</label>
              <input
                type="text"
                placeholder="Add guests"
                className={styles.searchInput}
                value={searchGuests}
                onChange={(e) => setSearchGuests(e.target.value)}
              />
            </div>
            <button type="submit" className={styles.searchBtn} aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </button>
          </form>
        </div>
        <div className={styles.heroImage}>
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1920&h=1080&fit=crop" alt="Beautiful travel destination" />
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <div className={styles.categoryScroll}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.categoryBtn} ${activeCategory === cat.id ? styles.categoryActive : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span className={styles.categoryIcon}>{cat.icon}</span>
              <span className={styles.categoryName}>{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              {activeCategory === 'all' ? 'Featured Stays' : `${categories.find(c => c.id === activeCategory)?.name} Stays`}
            </h2>
            <button className={styles.seeAll} onClick={() => router.push('/search')}>See all →</button>
          </div>

          <div className={styles.propertyGrid}>
            {filteredProperties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className={styles.empty}>
              <p>No properties found in this category. Try exploring other categories!</p>
            </div>
          )}
        </div>
      </section>

      {/* Trending Destinations */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Trending Destinations</h2>
          <p className={styles.sectionSubtitle}>Most popular choices for travelers</p>
          <div className={styles.destinationGrid}>
            {trendingDestinations.map((dest, i) => (
              <button
                key={dest.name}
                className={`${styles.destinationCard} animate-fade-in-up`}
                style={{ animationDelay: `${i * 0.1}s`, animationFillMode: 'both' }}
                onClick={() => router.push(`/search?q=${dest.name}`)}
              >
                <img src={dest.image} alt={dest.name} className={styles.destinationImg} />
                <div className={styles.destinationOverlay} />
                <div className={styles.destinationInfo}>
                  <h3 className={styles.destinationName}>{dest.name}</h3>
                  <p className={styles.destinationCount}>{dest.properties.toLocaleString()} properties</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <div className={styles.ctaText}>
              <h2 className={styles.ctaTitle}>Become a Host</h2>
              <p className={styles.ctaSubtitle}>Earn extra income by sharing your space. Join thousands of hosts on Easyenter.</p>
              <button className="btn btn-primary btn-lg" onClick={() => router.push('/host')}>Start Hosting</button>
            </div>
            <div className={styles.ctaImage}>
              <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&h=400&fit=crop" alt="Become a host" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
