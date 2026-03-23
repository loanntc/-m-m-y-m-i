import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { BookingProvider } from '@/contexts/BookingContext';

export const metadata: Metadata = {
  title: 'Mỹ Mi Nails | Premium Nail Studio',
  description:
    'Book your nail appointment at Mỹ Mi Nails. Choose from our service menu, customize your design, and book online. Professional gel nails, nail art, and hand care in Ho Chi Minh City.',
  keywords: [
    'nails',
    'nail salon',
    'gel nails',
    'nail art',
    'manicure',
    'nail studio',
    'ho chi minh',
    'làm móng',
    'nail tiệm',
  ],
  openGraph: {
    title: 'Mỹ Mi Nails | Premium Nail Studio',
    description: 'Book your dream nails online. Gel colors, nail art, and hand care.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>
        <LanguageProvider>
          <BookingProvider>
            <div className="flex min-h-screen flex-col">{children}</div>
          </BookingProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
