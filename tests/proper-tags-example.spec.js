import { test, expect } from '@playwright/test';

// Proper Playwright Tag Usage Examples

// 1. Single tag on test
test('basic login', {
  tag: '@smoke'
}, async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('#login-form')).toBeVisible();
});

// 2. Multiple tags on test
test('user registration', {
  tag: ['@smoke', '@regression', '@priority:high']
}, async ({ page }) => {
  await page.goto('/register');
  await page.fill('#username', 'testuser');
  await page.fill('#email', 'test@example.com');
  await page.click('#register-btn');
});

// 3. Tags on describe block
test.describe('Authentication Tests', {
  tag: ['@auth', '@critical']
}, () => {
  
  test('login with valid credentials', {
    tag: '@sanity'
  }, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'admin');
    await page.fill('#password', 'password');
    await page.click('#login');
  });

  test('login with invalid credentials', {
    tag: '@negative'
  }, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'invalid');
    await page.fill('#password', 'wrong');
    await page.click('#login');
    await expect(page.locator('.error')).toBeVisible();
  });
});

// 4. Nested describe blocks with tags
test.describe('E-commerce Tests', {
  tag: '@e2e'
}, () => {
  
  test.describe('Shopping Cart', {
    tag: '@cart'
  }, () => {
    
    test('add item to cart', {
      tag: ['@p0', '@smoke']
    }, async ({ page }) => {
      await page.goto('/products');
      await page.click('.product:first-child .add-to-cart');
      await expect(page.locator('.cart-count')).toHaveText('1');
    });

    test('remove item from cart', {
      tag: ['@p1', '@regression']
    }, async ({ page }) => {
      await page.goto('/cart');
      await page.click('.remove-item');
      await expect(page.locator('.cart-empty')).toBeVisible();
    });
  });

  test.describe('Checkout Process', {
    tag: '@checkout'
  }, () => {
    
    test('complete purchase', {
      tag: ['@p0', '@critical', '@payment']
    }, async ({ page }) => {
      await page.goto('/checkout');
      await page.fill('#card-number', '4111111111111111');
      await page.click('#complete-order');
      await expect(page.locator('.success')).toBeVisible();
    });
  });
});

// 5. Priority-based tags
test('high priority feature', {
  tag: ['@p0', '@blocker']
}, async ({ page }) => {
  await page.goto('/critical-feature');
  await expect(page.locator('.feature')).toBeVisible();
});

test('medium priority feature', {
  tag: ['@p1', '@major']
}, async ({ page }) => {
  await page.goto('/important-feature');
  await expect(page.locator('.feature')).toBeVisible();
});

test('low priority feature', {
  tag: ['@p2', '@minor']
}, async ({ page }) => {
  await page.goto('/nice-to-have');
  await expect(page.locator('.feature')).toBeVisible();
});

// 6. Environment-specific tags
test('production only test', {
  tag: ['@prod', '@live']
}, async ({ page }) => {
  await page.goto('/prod-feature');
  await expect(page.locator('.prod-only')).toBeVisible();
});

test('staging test', {
  tag: ['@staging', '@test-env']
}, async ({ page }) => {
  await page.goto('/staging-feature');
  await expect(page.locator('.staging-only')).toBeVisible();
});