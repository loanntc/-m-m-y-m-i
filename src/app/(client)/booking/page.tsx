import { Suspense } from 'react';
import BookingPageClient from './BookingPageClient';

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-rose-400">
          Loading...
        </div>
      }
    >
      <BookingPageClient />
    </Suspense>
  );
}
