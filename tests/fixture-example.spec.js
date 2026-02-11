import { test, expect } from '../fixtures/test-fixtures.js';

// Using custom fixtures
test.describe('Fixture Examples', () => {
  
  // Using loginPage fixture
  test('login with fixture', async ({ loginPage, page }) => {
    await page.goto('/login');
    await loginPage.login('user@test.com', 'password123');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Using homePage fixture
  test('search with fixture', async ({ homePage, page }) => {
    await page.goto('/');
    await homePage.search('laptop');
    const count = await homePage.getProductCount();
    expect(count).toBeGreaterThan(0);
  });

  // Using productPage fixture
  test('add to cart with fixture', async ({ productPage, page }) => {
    await page.goto('/products/1');
    await productPage.selectQuantity(2);
    await productPage.addToCart();
    const isVisible = await productPage.isSuccessMessageVisible();
    expect(isVisible).toBeTruthy();
  });

  // Using authenticatedPage fixture
  test('access dashboard directly', async ({ authenticatedPage }) => {
    // Already logged in via fixture
    await expect(authenticatedPage).toHaveURL(/dashboard/);
    await expect(authenticatedPage.locator('.user-profile')).toBeVisible();
  });

  // Using testUser fixture
  test('login with test user', async ({ testUser, page }) => {
    await page.goto('/login');
    await page.fill('#username', testUser.username);
    await page.fill('#password', testUser.password);
    await page.click('#login-button');
    await expect(page.locator('.welcome')).toContainText(testUser.name);
  });
});