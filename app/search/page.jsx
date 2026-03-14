'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import PropertyCard from '@/components/PropertyCard';
import { searchProperties, categories } from '@/data/properties';
import styles from './page.module.css';

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [filters, setFilters] = useState({ category: 'all', minPrice: 0, maxPrice: 1000, minRating: 0, sortBy: '' });
  const [results, setResults] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setResults(searchProperties(query, filters));
  }, [query, filters]);

  const amenityOptions = ['Wifi', 'Pool', 'Kitchen', 'Free parking', 'Air conditioning', 'Hot tub', 'Fireplace', 'Washer', 'TV', 'Gym'];
  const typeOptions = ['Villa', 'Apartment', 'House', 'Cabin', 'Treehouse', 'Chalet', 'Bungalow', 'Dome', 'Castle', 'Farmhouse'];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>{query ? `Results for "${query}"` : 'Explore all stays'}</h1>
            <p className={styles.subtitle}>{results.length} {results.length === 1 ? 'property' : 'properties'} found</p>
          </div>
          <div className={styles.headerActions}>
            <select className={styles.sort} value={filters.sortBy} onChange={(e) => setFilters({...filters, sortBy: e.target.value})}>
              <option value="">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="reviews">Most Reviews</option>
            </select>
            <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 21V14M4 10V3M12 21V12M12 8V3M20 21V16M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>
              Filters
            </button>
          </div>
        </div>

        <div className={styles.content}>
          <aside className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}>
            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Price Range</h3>
              <div className={styles.priceRange}>
                <input type="range" min="0" max="1000" step="10" value={filters.maxPrice} onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value)})} className={styles.slider} />
                <div className={styles.priceLabels}>
                  <span>${filters.minPrice}</span>
                  <span>${filters.maxPrice}+</span>
                </div>
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Property Type</h3>
              <div className={styles.filterGrid}>
                {typeOptions.map(type => (
                  <button key={type} className={`${styles.filterChip} ${filters.type === type ? styles.filterChipActive : ''}`} onClick={() => setFilters({...filters, type: filters.type === type ? '' : type})}>
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Minimum Rating</h3>
              <div className={styles.ratingBtns}>
                {[0, 4.5, 4.7, 4.9].map(r => (
                  <button key={r} className={`${styles.filterChip} ${filters.minRating === r ? styles.filterChipActive : ''}`} onClick={() => setFilters({...filters, minRating: r})}>
                    {r === 0 ? 'Any' : `${r}+  ★`}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <h3 className={styles.filterTitle}>Amenities</h3>
              <div className={styles.filterGrid}>
                {amenityOptions.map(amenity => (
                  <button key={amenity} className={`${styles.filterChip} ${(filters.amenities || []).includes(amenity) ? styles.filterChipActive : ''}`}
                    onClick={() => {
                      const current = filters.amenities || [];
                      const next = current.includes(amenity) ? current.filter(a => a !== amenity) : [...current, amenity];
                      setFilters({...filters, amenities: next});
                    }}>
                    {amenity}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterSection}>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={filters.superhost || false} onChange={(e) => setFilters({...filters, superhost: e.target.checked})} />
                <span>Superhost only</span>
              </label>
              <label className={styles.checkboxLabel}>
                <input type="checkbox" checked={filters.instantBook || false} onChange={(e) => setFilters({...filters, instantBook: e.target.checked})} />
                <span>Instant Book</span>
              </label>
            </div>

            <button className={styles.clearBtn} onClick={() => setFilters({ category: 'all', minPrice: 0, maxPrice: 1000, minRating: 0, sortBy: '' })}>
              Clear all filters
            </button>
          </aside>

          <div className={styles.results}>
            <div className={styles.propertyGrid}>
              {results.map((property, i) => (
                <PropertyCard key={property.id} property={property} index={i} />
              ))}
            </div>
            {results.length === 0 && (
              <div className={styles.empty}>
                <div className={styles.emptyIcon}>🔍</div>
                <h3>No properties found</h3>
                <p>Try adjusting your filters or search for a different destination</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
