import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display the main heading', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByText('Đi theo những bóng mây')).toBeVisible();
    await expect(page.getByText('Following the Clouds')).toBeVisible();
  });

  test('should display call-to-action buttons', async ({ page }) => {
    await page.goto('/');

    const startPlanningButton = page.getByRole('link', { name: /start planning/i });
    const exploreButton = page.getByRole('link', { name: /explore destinations/i });

    await expect(startPlanningButton).toBeVisible();
    await expect(exploreButton).toBeVisible();
  });

  test('should display feature cards', async ({ page }) => {
    await page.goto('/');

    const features = [
      'Personalized Itineraries',
      'Discover Activities',
      'Dining & Nightlife',
      'Accommodation',
      'Flight Booking',
      'Expert Agents',
    ];

    for (const feature of features) {
      await expect(page.getByText(feature)).toBeVisible();
    }
  });

  test('should navigate to plan page when clicking Start Planning', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /start planning/i }).click();

    await expect(page).toHaveURL('/plan');
  });

  test('should have responsive navigation', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Mobile menu button should be visible
    const menuButton = page.getByRole('button', { name: /toggle navigation menu/i });
    await expect(menuButton).toBeVisible();

    // Click to open mobile menu
    await menuButton.click();

    // Navigation links should be visible in mobile menu
    await expect(page.getByRole('link', { name: /home/i }).first()).toBeVisible();
  });
});
