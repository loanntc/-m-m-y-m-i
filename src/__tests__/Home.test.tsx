import { render, screen } from '@testing-library/react';

// Mock next/link
jest.mock('next/link', () => {
  return function MockLink({ children, href }: { children: React.ReactNode; href: string }) {
    return <a href={href}>{children}</a>;
  };
});

// Mock contexts
jest.mock('@/contexts/LanguageContext', () => ({
  useLanguage: () => ({
    t: (key: string) => key,
    lang: 'vi',
    setLang: jest.fn(),
  }),
  LanguageProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

jest.mock('@/contexts/BookingContext', () => ({
  useBooking: () => ({
    state: { currentStep: 0, serviceType: null, selectedColorIds: [] },
    dispatch: jest.fn(),
  }),
  BookingProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

import Home from '@/app/(client)/page';

describe('Home Page', () => {
  it('renders without crashing', () => {
    render(<Home />);
  });

  it('renders a booking CTA link', () => {
    render(<Home />);
    const bookingLinks = screen
      .getAllByRole('link')
      .filter((el) => el.getAttribute('href') === '/booking');
    expect(bookingLinks.length).toBeGreaterThan(0);
  });

  it('renders service package cards', () => {
    render(<Home />);
    // Should render the 3 service types
    expect(screen.getByText('149.000 ₫')).toBeInTheDocument();
    expect(screen.getByText('249.000 ₫')).toBeInTheDocument();
    expect(screen.getByText('349.000 ₫')).toBeInTheDocument();
  });
});
