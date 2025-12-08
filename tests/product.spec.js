import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { TestHelper } from '../utils/TestHelper.js';
import testData from '../test-data/testData.json';

test.describe('Product Tests', () => {
  let homePage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productPage = new ProductPage(page);
    await page.goto('/');
  });

  test('search for products', async ({ page }) => {
    await homePage.search('laptop');
    await page.waitForLoadState('networkidle');
    
    const productCount = await homePage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('view product details', async ({ page }) => {
    await page.goto('/products/1');
    
    const title = await productPage.getProductTitle();
    const price = await productPage.getProductPrice();
    
    expect(title).toBeTruthy();
    expect(price).toMatch(/\$\d+\.\d{2}/);
  });

  test('add product to cart', async ({ page }) => {
    await page.goto('/products/1');
    
    await productPage.selectQuantity(2);
    await productPage.addToCart();
    
    const isSuccessVisible = await productPage.isSuccessMessageVisible();
    expect(isSuccessVisible).toBeTruthy();
  });
});