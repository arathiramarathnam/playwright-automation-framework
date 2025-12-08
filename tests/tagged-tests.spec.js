import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

// a) Using Tags for Test Organization - Proper Playwright Way

test.describe('Login Tests with Tags', () => {
  
  // Smoke test with multiple tags
  test('successful login', {
    tag: ['@smoke', '@regression', '@priority:high', '@jira:LOGIN-001']
  }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/login');
    await loginPage.login('user@test.com', 'password123');
    await expect(page).toHaveURL(/dashboard/);
  });

  // Regression test
  test('login validation', {
    tag: ['@regression', '@priority:medium', '@jira:LOGIN-002']
  }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/login');
    await loginPage.click(loginPage.loginButton);
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Email is required');
  });

  // Critical priority test
  test('password reset', {
    tag: ['@smoke', '@priority:critical', '@jira:LOGIN-003']
  }, async ({ page }) => {
    await page.goto('/login');
    await page.click('#forgot-password');
    await expect(page).toHaveURL(/reset-password/);
  });

  // Low priority test
  test('remember me functionality', {
    tag: ['@regression', '@priority:low', '@jira:LOGIN-004']
  }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto('/login');
    await page.check('#remember-me');
    await loginPage.login('user@test.com', 'password123');
    // Verify remember me functionality
  });
});

// Tags on describe blocks
test.describe('Product Tests', {
  tag: ['@product', '@e2e']
}, () => {
  
  test('search products', {
    tag: ['@smoke', '@priority:high', '@jira:PROD-001']
  }, async ({ page }) => {
    await page.goto('/');
    await page.fill('#search', 'laptop');
    await page.press('#search', 'Enter');
    await expect(page.locator('.product-card')).toHaveCount(5);
  });

  test('add to cart', {
    tag: ['@regression', '@priority:medium', '@jira:PROD-002']
  }, async ({ page }) => {
    await page.goto('/products/1');
    await page.click('#add-to-cart');
    await expect(page.locator('.success-message')).toBeVisible();
  });
});