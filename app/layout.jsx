import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AuthProvider } from '@/components/AuthProvider';
import { WishlistProvider } from '@/components/WishlistProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Easyenter — Find Your Perfect Stay',
  description: 'Discover and book unique accommodations around the world. From beachfront villas to mountain retreats, find your perfect stay with Easyenter.',
  keywords: 'vacation rental, accommodation, booking, travel, airbnb alternative',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AuthProvider>
            <WishlistProvider>
              <Navbar />
              <main className="page-content">
                {children}
              </main>
              <Footer />
            </WishlistProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
