import { render, screen } from '@testing-library/react';
import Home from '@/app/page';

// Mock the next/link component
jest.mock('next/link', () => {
  return function MockLink({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) {
    return <a href={href}>{children}</a>;
  };
});

// Mock the layout components
jest.mock('@/components/layout/Header', () => {
  return function MockHeader() {
    return <header data-testid="header">Header</header>;
  };
});

jest.mock('@/components/layout/Footer', () => {
  return function MockFooter() {
    return <footer data-testid="footer">Footer</footer>;
  };
});

describe('Home Page', () => {
  it('renders the main heading', () => {
    render(<Home />);

    expect(screen.getByText('Đi theo những bóng mây')).toBeInTheDocument();
    expect(screen.getByText('Following the Clouds')).toBeInTheDocument();
  });

  it('renders the hero description', () => {
    render(<Home />);

    expect(
      screen.getByText(/Plan your perfect journey with personalized travel itineraries/i)
    ).toBeInTheDocument();
  });

  it('renders call-to-action buttons', () => {
    render(<Home />);

    expect(screen.getByRole('link', { name: /start planning/i })).toHaveAttribute('href', '/plan');
    expect(screen.getByRole('link', { name: /explore destinations/i })).toHaveAttribute(
      'href',
      '/explore'
    );
  });

  it('renders all feature cards', () => {
    render(<Home />);

    const featureTitles = [
      'Personalized Itineraries',
      'Discover Activities',
      'Dining & Nightlife',
      'Accommodation',
      'Flight Booking',
      'Expert Agents',
    ];

    featureTitles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  it('renders the header component', () => {
    render(<Home />);

    expect(screen.getByTestId('header')).toBeInTheDocument();
  });

  it('renders the footer component', () => {
    render(<Home />);

    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });
});
