'use client';
import { useState } from 'react';
import { properties, users, sampleBookings } from '@/data/properties';
import styles from './page.module.css';

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview');

  const stats = [
    { label: 'Total Users', value: '12,847', icon: '👥', change: '+324 this month' },
    { label: 'Total Properties', value: '2,456', icon: '🏠', change: '+89 this month' },
    { label: 'Total Bookings', value: '8,932', icon: '📋', change: '+412 this month' },
    { label: 'Revenue', value: '$1.2M', icon: '💰', change: '+18% vs last month' },
  ];

  const pendingProperties = properties.slice(0, 3);
  const recentUsers = [
    { name: 'Alex Johnson', email: 'alex@email.com', role: 'Guest', date: '2025-03-14', status: 'Active' },
    { name: 'Sarah Mitchell', email: 'sarah@email.com', role: 'Host', date: '2025-03-13', status: 'Active' },
    { name: 'David Chen', email: 'david@email.com', role: 'Host', date: '2025-03-12', status: 'Active' },
    { name: 'Lisa Park', email: 'lisa@email.com', role: 'Guest', date: '2025-03-11', status: 'Suspended' },
    { name: 'Mike Johnson', email: 'mike@email.com', role: 'Host', date: '2025-03-10', status: 'Active' },
  ];

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Admin Dashboard</h1>
          <p className={styles.subtitle}>Platform overview and management</p>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.statCard}>
              <div className={styles.statIcon}>{stat.icon}</div>
              <div>
                <p className={styles.statLabel}>{stat.label}</p>
                <h3 className={styles.statValue}>{stat.value}</h3>
                <span className={styles.statChange}>{stat.change}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="tabs" style={{marginBottom: 'var(--space-6)'}}>
          {['overview', 'users', 'properties', 'bookings'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className={styles.overviewGrid}>
            <div className={styles.chartCard}>
              <h3>Revenue Overview</h3>
              <div className={styles.chart}>
                {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => (
                  <div key={m} className={styles.chartBar}>
                    <div className={styles.bar} style={{height: `${[30,45,35,60,75,55,80,90,70,85,95,65][i]}%`}} />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.activityCard}>
              <h3>Recent Activity</h3>
              <div className={styles.activityList}>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#059669'}} />New host registration<small>1m ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#3B82F6'}} />Property approved<small>15m ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#D97706'}} />Dispute opened #1234<small>1h ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#059669'}} />Booking completed<small>2h ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#DC2626'}} />Report submitted<small>3h ago</small></div>
                <div className={styles.activityItem}><span className={styles.activityDot} style={{background:'#3B82F6'}} />Payout processed<small>5h ago</small></div>
              </div>
            </div>
          </div>
        )}

        {tab === 'users' && (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((u, i) => (
                  <tr key={i}>
                    <td><strong>{u.name}</strong></td>
                    <td>{u.email}</td>
                    <td><span className={`badge ${u.role === 'Host' ? 'badge-primary' : 'badge-success'}`}>{u.role}</span></td>
                    <td>{u.date}</td>
                    <td><span className={`badge ${u.status === 'Active' ? 'badge-success' : 'badge-error'}`}>{u.status}</span></td>
                    <td>
                      <div className={styles.tableActions}>
                        <button className="btn btn-ghost btn-sm">View</button>
                        <button className="btn btn-ghost btn-sm" style={{color:'#DC2626'}}>{u.status === 'Active' ? 'Suspend' : 'Activate'}</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'properties' && (
          <div>
            <h3 style={{marginBottom: 'var(--space-4)'}}>Pending Approval ({pendingProperties.length})</h3>
            <div className={styles.approvalList}>
              {pendingProperties.map(p => (
                <div key={p.id} className={styles.approvalCard}>
                  <img src={p.images[0]} alt={p.title} className={styles.approvalImg} />
                  <div className={styles.approvalInfo}>
                    <h4>{p.title}</h4>
                    <p>{p.location} · {p.type}</p>
                    <p>${p.price}/night · Host: {p.host.name}</p>
                  </div>
                  <div className={styles.approvalActions}>
                    <button className="btn btn-primary btn-sm">Approve</button>
                    <button className="btn btn-secondary btn-sm">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'bookings' && (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Property</th>
                  <th>Guest</th>
                  <th>Dates</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {sampleBookings.map(b => {
                  const p = properties.find(pr => pr.id === b.propertyId);
                  return (
                    <tr key={b.id}>
                      <td><strong>#{b.id}</strong></td>
                      <td>{p?.title.substring(0,30)}...</td>
                      <td>Guest #{b.userId}</td>
                      <td>{b.checkIn} → {b.checkOut}</td>
                      <td><strong>${b.totalPrice}</strong></td>
                      <td><span className={`badge ${b.status === 'confirmed' ? 'badge-success' : b.status === 'pending' ? 'badge-warning' : 'badge-primary'}`}>{b.status}</span></td>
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
