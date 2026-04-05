'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl" aria-hidden="true">
            💅
          </span>
          <div>
            <span className="block text-lg font-bold tracking-tight text-rose-500 leading-tight group-hover:text-rose-600 transition-colors">
              Mỹ Mi Nails
            </span>
            <span className="block text-xs text-rose-300 leading-tight">{t('nav.tagline')}</span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
          >
            {t('nav.home')}
          </Link>
          <Link
            href="/#services"
            className="text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
          >
            {t('nav.services')}
          </Link>
          <Link
            href="/booking"
            className="rounded-full bg-rose-400 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-rose-500 transition-all hover:shadow-md"
          >
            {t('nav.booking')}
          </Link>
          <LanguageSwitcher />
        </nav>

        {/* Mobile */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-rose-400 hover:bg-rose-50 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-rose-100 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              {t('nav.home')}
            </Link>
            <Link
              href="/#services"
              onClick={() => setMobileOpen(false)}
              className="py-2 text-sm font-medium text-neutral-600 hover:text-rose-500 transition-colors"
            >
              {t('nav.services')}
            </Link>
            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full bg-rose-400 px-5 py-2.5 text-center text-sm font-semibold text-white shadow hover:bg-rose-500 transition-all"
            >
              {t('nav.booking')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
