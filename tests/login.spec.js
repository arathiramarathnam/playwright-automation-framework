import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
import testData from '../test-data/testData.json';

test.describe('Login Tests', () => {
  let loginPage;
  let homePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
    await page.goto('/login');
  });

  test('successful login with valid credentials', { tag: '@functional', '@p0': Login, '@ui': Login}, async ({ page }) => {
    const { email, password } = testData.users.validUser;
    
    await loginPage.login(email, password);
    await expect(page).toHaveURL(/dashboard/);
    
    const isLoggedIn = await homePage.isUserLoggedIn();
    expect(isLoggedIn).toBeTruthy();
  });

  test('failed login with invalid credentials', async ({ page }) => {
    const { email, password } = testData.users.invalidUser;
    
    await loginPage.login(email, password);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Invalid credentials');
  });

  test('login form validation', async ({ page }) => {
    await loginPage.click(loginPage.loginButton);
    
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain('Email is required');
  });
});