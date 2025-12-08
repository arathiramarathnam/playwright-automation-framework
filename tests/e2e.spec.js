import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import testData from '../test-data/testData.json';

test.describe('End-to-End Tests', () => {
  test('complete user journey: login, search, and purchase', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const productPage = new ProductPage(page);

    // Login
    await page.goto('/login');
    await loginPage.login(testData.users.validUser.email, testData.users.validUser.password);
    await expect(page).toHaveURL(/dashboard/);

    // Search for product
    await homePage.search('laptop');
    await page.waitForLoadState('networkidle');
    
    const productCount = await homePage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    // View first product
    await page.click('.product-card:first-child');
    
    // Add to cart
    await productPage.selectQuantity(1);
    await productPage.addToCart();
    
    const isSuccessVisible = await productPage.isSuccessMessageVisible();
    expect(isSuccessVisible).toBeTruthy();

    // Go to cart
    await homePage.clickCart();
    await expect(page).toHaveURL(/cart/);
  });
});