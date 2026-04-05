import { render, screen } from '@testing-library/react';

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
        'nav.services': 'Services',
        'nav.admin': 'Admin',
        'footer.tagline': 'Where beauty meets precision',
        'footer.address': '123 Beauty Street, District 1',
        'footer.phone': '+84 901 234 567',
        'footer.hours': 'Mon–Sat: 9:00 AM – 7:00 PM',
        'footer.rights': 'All rights reserved.',
        'footer.followUs': 'Follow Us',
      };
      return map[key] ?? key;
    },
    lang: 'en',
    setLang: jest.fn(),
  }),
}));

import Footer from '@/components/layout/Footer';

describe('Footer Component', () => {
  it('renders the brand name', () => {
    render(<Footer />);
    expect(screen.getByText('Mỹ Mi Nails')).toBeInTheDocument();
  });

  it('renders contact info', () => {
    render(<Footer />);
    expect(screen.getByText('+84 901 234 567')).toBeInTheDocument();
  });

  it('renders the copyright notice with current year', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(String(currentYear)))).toBeInTheDocument();
  });

  it('renders social media links', () => {
    render(<Footer />);
    expect(screen.getByLabelText(/facebook/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/instagram/i)).toBeInTheDocument();
  });
});
