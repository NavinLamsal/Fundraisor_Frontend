import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import AuthOverlay from '@/components/auth/AuthOverlay';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Fundraiser Platform',
  description: 'Premium fundraising platform for everyone',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {children}
          </main>
          <AuthOverlay />
        </AuthProvider>
      </body>
    </html>
  );
}
