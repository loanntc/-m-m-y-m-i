import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Đi theo những bóng mây | Travel Itinerary Planner',
  description:
    'Plan your perfect trip with personalized itineraries. Discover destinations, activities, dining, and more. Whether solo or family travel, create your ideal journey.',
  keywords: [
    'travel',
    'itinerary',
    'trip planning',
    'vacation',
    'destinations',
    'activities',
    'restaurants',
    'hotels',
    'flights',
  ],
  openGraph: {
    title: 'Đi theo những bóng mây | Following the Clouds',
    description: 'Your personalized travel itinerary planner',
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
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
