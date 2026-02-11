import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';

// Custom fixtures
export const test = base.extend({
  
  // Page Object fixtures
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },

  // Authenticated user fixture
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('#username', 'admin@test.com');
    await page.fill('#password', 'password123');
    await page.click('#login-button');
    await page.waitForURL('**/dashboard');
    await use(page);
  },

  // Test data fixture
  testUser: async ({}, use) => {
    await use({
      username: 'test@example.com',
      password: 'test123',
      name: 'Test User'
    });
  }
});

export { expect } from '@playwright/test';