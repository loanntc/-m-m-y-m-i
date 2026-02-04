import { render, screen, fireEvent } from '@testing-library/react';
import Header from '@/components/layout/Header';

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

describe('Header Component', () => {
  it('renders the logo', () => {
    render(<Header />);

    expect(screen.getByText('Bóng Mây')).toBeInTheDocument();
  });

  it('renders navigation links on desktop', () => {
    render(<Header />);

    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /explore/i })).toHaveAttribute('href', '/explore');
    expect(screen.getByRole('link', { name: /plan trip/i })).toHaveAttribute('href', '/plan');
    expect(screen.getByRole('link', { name: /about/i })).toHaveAttribute('href', '/about');
  });

  it('renders the sign in button', () => {
    render(<Header />);

    const signInButtons = screen.getAllByRole('link', { name: /sign in/i });
    expect(signInButtons.length).toBeGreaterThan(0);
    expect(signInButtons[0]).toHaveAttribute('href', '/login');
  });

  it('toggles mobile menu when hamburger button is clicked', () => {
    render(<Header />);

    const menuButton = screen.getByRole('button', { name: /toggle navigation menu/i });

    // Initially, mobile menu should not show additional links (they're in the desktop nav)
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    // Click to open
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');

    // Click to close
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });
});
