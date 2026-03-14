'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/AuthProvider';
import styles from '../login/page.module.css';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [error, setError] = useState('');

  const handleNext = (e) => {
    e.preventDefault();
    if (step === 1 && !form.email) { setError('Please enter your email'); return; }
    if (step === 2 && (!form.name || !form.password)) { setError('Please fill in all fields'); return; }
    setError('');
    if (step < 3) setStep(step + 1);
    else {
      signup(form);
      router.push('/');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>Join Easyenter and start exploring</p>
        </div>

        <div className={styles.steps}>
          {[1, 2, 3].map(s => (
            <div key={s} className={`${styles.step} ${s <= step ? styles.stepActive : ''}`} />
          ))}
        </div>

        <form onSubmit={handleNext} className={styles.form}>
          {error && <div className={styles.error}>{error}</div>}

          {step === 1 && (
            <>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input type="email" className={styles.input} placeholder="you@example.com" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Phone (optional)</label>
                <input type="tel" className={styles.input} placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className={styles.field}>
                <label className={styles.label}>Full Name</label>
                <input type="text" className={styles.input} placeholder="John Doe" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Password</label>
                <input type="password" className={styles.input} placeholder="Create a strong password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} />
              </div>
            </>
          )}

          {step === 3 && (
            <div style={{ textAlign: 'center', padding: 'var(--space-6)' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-4)', fontSize: '2rem' }}>
                🎉
              </div>
              <h3 style={{ marginBottom: 'var(--space-2)' }}>Almost there!</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-sm)' }}>Click below to complete your registration and start exploring amazing stays.</p>
            </div>
          )}

          <button type="submit" className={styles.submitBtn}>
            {step < 3 ? 'Continue' : 'Create Account'}
          </button>

          {step > 1 && (
            <button type="button" className={styles.socialBtn} onClick={() => setStep(step - 1)} style={{ justifyContent: 'center' }}>
              Back
            </button>
          )}
        </form>

        {step === 1 && (
          <>
            <div className={styles.divider}><span>or continue with</span></div>
            <div className={styles.socialBtns}>
              <button className={styles.socialBtn} onClick={() => { signup({ name: 'Guest User', email: 'guest@email.com' }); router.push('/'); }}>
                <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Google
              </button>
              <button className={styles.socialBtn} onClick={() => { signup({ name: 'Guest User', email: 'guest@email.com' }); router.push('/'); }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.09.42-1.09-.48-2.09-.5-3.24 0-1.44.62-2.2.44-3.06-.42C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.98-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                Apple
              </button>
            </div>
          </>
        )}

        <p className={styles.footer}>
          Already have an account? <Link href="/login" className={styles.link}>Log in</Link>
        </p>
      </div>
    </div>
  );
}
