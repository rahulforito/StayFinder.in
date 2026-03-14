'use client';
import { useState, useEffect } from 'react';
import { useAuth } from '@/components/AuthProvider';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', bio: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (user) setForm({ name: user.name || '', email: user.email || '', phone: user.phone || '', bio: user.bio || '' });
  }, [user]);

  if (!mounted) return null;
  if (!user) { router.push('/login'); return null; }

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={styles.profileCard}>
              <img src={user.avatar} alt={user.name} className={styles.avatar} />
              <h2 className={styles.name}>{user.name}</h2>
              <p className={styles.email}>{user.email}</p>
              <div className={styles.badges}>
                {user.verified && <span className="badge badge-success">✓ Verified</span>}
                <span className="badge badge-primary">{user.role === 'host' ? 'Host' : 'Guest'}</span>
              </div>
              <p className={styles.joinDate}>Member since {user.joinDate}</p>
            </div>
          </aside>

          <main className={styles.main}>
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h2>Personal Information</h2>
                <button className="btn btn-secondary" onClick={() => setEditing(!editing)}>
                  {editing ? 'Cancel' : 'Edit'}
                </button>
              </div>

              {editing ? (
                <div className={styles.form}>
                  <div className={styles.field}>
                    <label>Full Name</label>
                    <input type="text" className={styles.input} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
                  </div>
                  <div className={styles.field}>
                    <label>Email</label>
                    <input type="email" className={styles.input} value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
                  </div>
                  <div className={styles.field}>
                    <label>Phone</label>
                    <input type="tel" className={styles.input} value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
                  </div>
                  <div className={styles.field}>
                    <label>Bio</label>
                    <textarea className={styles.textarea} rows={3} value={form.bio} onChange={(e) => setForm({...form, bio: e.target.value})} placeholder="Tell us about yourself..." />
                  </div>
                  <button className="btn btn-primary" onClick={handleSave}>Save Changes</button>
                </div>
              ) : (
                <div className={styles.infoGrid}>
                  <div className={styles.infoItem}><label>Full Name</label><p>{user.name}</p></div>
                  <div className={styles.infoItem}><label>Email</label><p>{user.email}</p></div>
                  <div className={styles.infoItem}><label>Phone</label><p>{user.phone || 'Not provided'}</p></div>
                  <div className={styles.infoItem}><label>Bio</label><p>{user.bio || 'No bio yet'}</p></div>
                </div>
              )}
            </div>

            <div className="divider" />

            <div className={styles.section}>
              <h2>Account Settings</h2>
              <div className={styles.settingsList}>
                <div className={styles.settingItem}>
                  <div><strong>Notifications</strong><p>Manage your notification preferences</p></div>
                  <button className="btn btn-ghost">→</button>
                </div>
                <div className={styles.settingItem}>
                  <div><strong>Privacy & Security</strong><p>Manage your password and privacy settings</p></div>
                  <button className="btn btn-ghost">→</button>
                </div>
                <div className={styles.settingItem}>
                  <div><strong>Payment Methods</strong><p>Manage your payment information</p></div>
                  <button className="btn btn-ghost">→</button>
                </div>
              </div>
            </div>

            <div className="divider" />

            <button className="btn btn-secondary" onClick={() => { logout(); router.push('/'); }} style={{color: '#DC2626', borderColor: '#DC2626'}}>
              Log Out
            </button>
          </main>
        </div>
      </div>
    </div>
  );
}
