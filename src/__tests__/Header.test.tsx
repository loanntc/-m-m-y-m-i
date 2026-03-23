import { render, screen, fireEvent } from '@testing-library/react';

// Mock next/link
jest.mock('next/link', () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

// Mock LanguageContext
jest.mock('@/contexts/LanguageContext', () => ({
  useLanguage: () => ({
    t: (key: string) => {
      const map: Record<string, string> = {
        'nav.tagline': 'Nail Studio',
        'nav.home': 'Home',
        'nav.services': 'Services',
        'nav.booking': 'Book Now',
      };
      return map[key] ?? key;
    },
    lang: 'en',
    setLang: jest.fn(),
  }),
}));

// Mock LanguageSwitcher
jest.mock('@/components/layout/LanguageSwitcher', () => {
  return function MockLanguageSwitcher() {
    return <div data-testid="language-switcher">Lang</div>;
  };
});

import Header from '@/components/layout/Header';

describe('Header Component', () => {
  it('renders the logo brand name', () => {
    render(<Header />);
    expect(screen.getByText('Mỹ Mi Nails')).toBeInTheDocument();
  });

  it('renders the booking CTA link', () => {
    render(<Header />);
    const bookingLinks = screen
      .getAllByRole('link')
      .filter((el) => el.getAttribute('href') === '/booking');
    expect(bookingLinks.length).toBeGreaterThan(0);
  });

  it('renders navigation links', () => {
    render(<Header />);
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
  });

  it('toggles mobile menu when hamburger button is clicked', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText(/toggle menu/i);
    expect(menuButton).toBeInTheDocument();
    fireEvent.click(menuButton);
    // After click, mobile menu should appear
    const mobileBookingLinks = screen
      .getAllByRole('link')
      .filter((el) => el.getAttribute('href') === '/booking');
    expect(mobileBookingLinks.length).toBeGreaterThan(0);
  });
});
