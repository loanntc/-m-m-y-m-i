import { render, screen } from '@testing-library/react';
import Footer from '@/components/layout/Footer';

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

describe('Footer Component', () => {
  it('renders the logo', () => {
    render(<Footer />);

    expect(screen.getByText('Bóng Mây')).toBeInTheDocument();
  });

  it('renders company links section', () => {
    render(<Footer />);

    expect(screen.getByText('Company')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about us/i })).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: /careers/i })).toHaveAttribute('href', '/careers');
    expect(screen.getByRole('link', { name: /contact/i })).toHaveAttribute('href', '/contact');
  });

  it('renders services links section', () => {
    render(<Footer />);

    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /plan trip/i })).toHaveAttribute('href', '/plan');
    expect(screen.getByRole('link', { name: /explore/i })).toHaveAttribute('href', '/explore');
    expect(screen.getByRole('link', { name: /travel agents/i })).toHaveAttribute(
      'href',
      '/agents'
    );
  });

  it('renders support links section', () => {
    render(<Footer />);

    expect(screen.getByText('Support')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /help center/i })).toHaveAttribute('href', '/help');
    expect(screen.getByRole('link', { name: /terms of service/i })).toHaveAttribute(
      'href',
      '/terms'
    );
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute(
      'href',
      '/privacy'
    );
  });

  it('renders the copyright notice with current year', () => {
    render(<Footer />);

    const currentYear = new Date().getFullYear();
    expect(
      screen.getByText(new RegExp(`© ${currentYear} Đi theo những bóng mây`, 'i'))
    ).toBeInTheDocument();
  });
});
