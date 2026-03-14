'use client';
import { useState } from 'react';
import Link from 'next/link';
import { properties, sampleBookings } from '@/data/properties';
import styles from './page.module.css';

export default function HostDashboard() {
  const [tab, setTab] = useState('overview');
  const hostProperties = properties.slice(0, 4);
  const hostBookings = sampleBookings;

  const stats = [
    { label: 'Total Earnings', value: '$12,450', icon: '💰', change: '+18%' },
    { label: 'This Month', value: '$3,200', icon: '📊', change: '+12%' },
    { label: 'Active Listings', value: '4', icon: '🏠', change: '0' },
    { label: 'Pending Bookings', value: '2', icon: '📋', change: '+2' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Host Dashboard</h1>
            <p className={styles.subtitle}>Manage your properties and bookings</p>
          </div>
          <Link href="/host/add" className="btn btn-primary">+ Add Property</Link>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statIcon}>{stat.icon}</div>
              <div>
                <p className={styles.statLabel}>{stat.label}</p>
                <h3 className={styles.statValue}>{stat.value}</h3>
                <span className={styles.statChange}>{stat.change} vs last month</span>
              </div>
            </div>
          ))}
        </div>

        <div className="tabs" style={{marginBottom: 'var(--space-6)'}}>
          {['overview', 'listings', 'bookings'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className={styles.overviewGrid}>
            <div className={styles.chartCard}>
              <h3>Earnings Overview</h3>
              <div className={styles.chart}>
                {['Jan','Feb','Mar','Apr','May','Jun'].map((m, i) => (
                  <div key={m} className={styles.chartBar}>
                    <div className={styles.bar} style={{height: `${[40,55,45,70,85,65][i]}%`}} />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.recentCard}>
              <h3>Recent Activity</h3>
              <div className={styles.activityList}>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#059669'}} />New booking confirmed - $450<small>2 hours ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#D97706'}} />Booking request pending<small>5 hours ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#3B82F6'}} />New review received - 5★<small>1 day ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#059669'}} />Payout of $1,200 received<small>3 days ago</small></div>
              </div>
            </div>
          </div>
        )}

        {tab === 'listings' && (
          <div className={styles.listingsGrid}>
            {hostProperties.map(p => (
              <div key={p.id} className={styles.listingCard}>
                <img src={p.images[0]} alt={p.title} className={styles.listingImg} />
                <div className={styles.listingInfo}>
                  <h3>{p.title}</h3>
                  <p>{p.location}</p>
                  <div className={styles.listingMeta}>
                    <span>${p.price}/night</span>
                    <span>★ {p.rating}</span>
                    <span className="badge badge-success">Active</span>
                  </div>
                  <div className={styles.listingActions}>
                    <button className="btn btn-secondary btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Manage Calendar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'bookings' && (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Property</th>
                  <th>Guest</th>
                  <th>Dates</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {hostBookings.map(b => {
                  const p = properties.find(pr => pr.id === b.propertyId);
                  return (
                    <tr key={b.id}>
                      <td><div className={styles.tableProperty}><img src={p?.images[0]} alt="" />{p?.title.substring(0,30)}...</div></td>
                      <td>Guest #{b.userId}</td>
                      <td>{b.checkIn} → {b.checkOut}</td>
                      <td className={styles.tableAmount}>${b.totalPrice}</td>
                      <td><span className={`badge ${b.status === 'confirmed' ? 'badge-success' : b.status === 'pending' ? 'badge-warning' : 'badge-primary'}`}>{b.status}</span></td>
                      <td>
                        {b.status === 'pending' ? (
                          <div className={styles.tableActions}>
                            <button className="btn btn-primary btn-sm">Accept</button>
                            <button className="btn btn-ghost btn-sm">Decline</button>
                          </div>
                        ) : (
                          <button className="btn btn-ghost btn-sm">View</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
