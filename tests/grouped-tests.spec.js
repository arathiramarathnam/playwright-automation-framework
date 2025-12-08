import { test, expect } from '@playwright/test';

// d) Group Tests and Run Only One Test

test.describe('User Management Tests', () => {
  
  test.describe('Authentication Group', () => {
    test('login test @auth', async ({ page }) => {
      await page.goto('/login');
      await expect(page.locator('#login-form')).toBeVisible();
    });

    test('logout test @auth', async ({ page }) => {
      await page.goto('/dashboard');
      await page.click('#logout');
      await expect(page).toHaveURL(/login/);
    });
  });

  test.describe('Profile Group', () => {
    test('view profile @profile', async ({ page }) => {
      await page.goto('/profile');
      await expect(page.locator('.profile-info')).toBeVisible();
    });

    test('edit profile @profile', async ({ page }) => {
      await page.goto('/profile/edit');
      await page.fill('#name', 'New Name');
      await page.click('#save');
    });
  });
});

// Only run this specific test
test.describe('Critical Tests', () => {
  
  test.only('payment processing @critical @payment', async ({ page }) => {
    // This test will run exclusively when using test.only
    await page.goto('/checkout');
    await page.fill('#card-number', '4111111111111111');
    await page.click('#pay-now');
    await expect(page.locator('.success')).toBeVisible();
  });

  test('order confirmation @payment', async ({ page }) => {
    // This test will be skipped when test.only is used above
    await page.goto('/orders');
    await expect(page.locator('.order-list')).toBeVisible();
  });
});

// Skip this test group
test.describe.skip('Maintenance Tests', () => {
  test('database cleanup', async ({ page }) => {
    // This entire group will be skipped
  });
});

// Configure tests for specific conditions
test.describe('Browser Specific Tests', () => {
  
  test('Chrome only test', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Chrome only test');
    await page.goto('/chrome-features');
  });

  test('Mobile only test', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile only test');
    await page.goto('/mobile-app');
  });
});