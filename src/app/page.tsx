import Link from 'next/link';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-sky-50 to-white dark:from-slate-900 dark:to-slate-800">
      <Header />

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl">
            <span className="block text-sky-600 dark:text-sky-400">Đi theo những bóng mây</span>
            <span className="mt-2 block text-2xl font-medium text-slate-600 dark:text-slate-300 sm:text-3xl">
              Following the Clouds
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Plan your perfect journey with personalized travel itineraries. From breathtaking
            destinations to local cuisines, we help you create unforgettable experiences.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/plan"
              className="rounded-full bg-sky-600 px-8 py-3 text-lg font-semibold text-white shadow-lg transition-all hover:bg-sky-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
            >
              Start Planning
            </Link>
            <Link
              href="/explore"
              className="rounded-full border-2 border-slate-300 bg-white px-8 py-3 text-lg font-semibold text-slate-700 transition-all hover:border-sky-500 hover:text-sky-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              Explore Destinations
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="mx-auto mt-24 max-w-6xl px-4">
          <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 dark:text-white">
            Plan Your Dream Trip
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              title="Personalized Itineraries"
              description="Get custom travel plans based on your preferences, whether you're traveling solo or with family."
              icon="🗺️"
            />
            <FeatureCard
              title="Discover Activities"
              description="Find the best activities, attractions, and hidden gems at your destination."
              icon="🎯"
            />
            <FeatureCard
              title="Dining & Nightlife"
              description="Explore local restaurants, cafes, and bars with reservation assistance."
              icon="🍽️"
            />
            <FeatureCard
              title="Accommodation"
              description="Find and book the perfect place to stay, from hotels to unique local stays."
              icon="🏨"
            />
            <FeatureCard
              title="Flight Booking"
              description="Compare and book flights with our trusted travel partners."
              icon="✈️"
            />
            <FeatureCard
              title="Expert Agents"
              description="Connect with qualified travel agents for personalized assistance."
              icon="👤"
            />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:shadow-xl dark:bg-slate-800">
      <div className="mb-4 text-4xl">{icon}</div>
      <h3 className="mb-2 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300">{description}</p>
    </div>
  );
}
