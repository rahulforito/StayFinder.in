'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';
import { useAuth } from './AuthProvider';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClick);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClick);
    };
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L2 12L6 12L6 26L13 26L13 18H19V26H26V12L30 12L16 2Z" fill="var(--primary)" />
            <circle cx="16" cy="11" r="3" fill="white" />
          </svg>
          <span>Easyenter</span>
        </Link>

        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/search" className={styles.navLink}>Explore</Link>
          <Link href="/wishlist" className={styles.navLink}>Wishlist</Link>
          <Link href="/messages" className={styles.navLink}>Messages</Link>
        </div>

        <div className={styles.navActions}>
          <Link href="/host" className={styles.hostBtn}>Become a Host</Link>

          <button onClick={toggleTheme} className={styles.themeBtn} aria-label="Toggle theme">
            {theme === 'light' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            )}
          </button>

          <div className={styles.userMenu} ref={menuRef}>
            <button className={styles.userBtn} onClick={() => setMenuOpen(!menuOpen)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
              {user ? (
                <img src={user.avatar} alt={user.name} className={styles.userAvatar} />
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--text-tertiary)"><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v2h20v-2c0-3.33-6.67-5-10-5z"/></svg>
              )}
            </button>

            {menuOpen && (
              <div className={styles.dropdown}>
                {user ? (
                  <>
                    <div className={styles.dropdownHeader}>
                      <img src={user.avatar} alt={user.name} className={styles.dropdownAvatar} />
                      <div>
                        <div className={styles.dropdownName}>{user.name}</div>
                        <div className={styles.dropdownEmail}>{user.email}</div>
                      </div>
                    </div>
                    <div className={styles.dropdownDivider} />
                    <Link href="/profile" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Profile</Link>
                    <Link href="/bookings" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>My Bookings</Link>
                    <Link href="/wishlist" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Wishlist</Link>
                    <Link href="/messages" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Messages</Link>
                    <div className={styles.dropdownDivider} />
                    <Link href="/host" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Host Dashboard</Link>
                    <Link href="/admin" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Admin Panel</Link>
                    <div className={styles.dropdownDivider} />
                    <button className={styles.dropdownItem} onClick={() => { logout(); setMenuOpen(false); }}>Log Out</button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className={`${styles.dropdownItem} ${styles.dropdownBold}`} onClick={() => setMenuOpen(false)}>Log in</Link>
                    <Link href="/signup" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Sign up</Link>
                    <div className={styles.dropdownDivider} />
                    <Link href="/host" className={styles.dropdownItem} onClick={() => setMenuOpen(false)}>Host your home</Link>
                  </>
                )}
              </div>
            )}
          </div>

          <button className={styles.mobileToggle} onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileMenu}>
          <Link href="/" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/search" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Explore</Link>
          <Link href="/wishlist" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Wishlist</Link>
          <Link href="/messages" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Messages</Link>
          <Link href="/bookings" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>My Bookings</Link>
          <Link href="/host" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Host Dashboard</Link>
          <div className={styles.dropdownDivider} />
          {user ? (
            <>
              <Link href="/profile" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Profile</Link>
              <button className={styles.mobileLink} onClick={() => { logout(); setMobileOpen(false); }}>Log Out</button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Log In</Link>
              <Link href="/signup" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
