# Playwright Fixtures Guide

## What are Fixtures?

Fixtures are **reusable setup/teardown code** that provide consistent test environment and dependencies.

## Built-in Fixtures

Playwright provides these fixtures automatically:

```javascript
test('example', async ({ page, browser, context, request }) => {
  // page - Browser page instance
  // browser - Browser instance
  // context - Browser context
  // request - API request context
});
```

### Common Built-in Fixtures:
- **page** - Browser page for UI testing
- **browser** - Browser instance
- **context** - Isolated browser context
- **request** - API testing
- **browserName** - Current browser name
- **isMobile** - Mobile device flag

## Custom Fixtures Location

**File:** `fixtures/test-fixtures.js`

## Creating Custom Fixtures

### 1. Page Object Fixtures
```javascript
import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  }
});
```

### 2. Authenticated User Fixture
```javascript
export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('#username', 'admin@test.com');
    await page.fill('#password', 'password123');
    await page.click('#login-button');
    await use(page);
  }
});
```

### 3. Test Data Fixture
```javascript
export const test = base.extend({
  testUser: async ({}, use) => {
    await use({
      username: 'test@example.com',
      password: 'test123'
    });
  }
});
```

## Using Fixtures in Tests

```javascript
import { test, expect } from '../fixtures/test-fixtures.js';

test('login test', async ({ loginPage, page }) => {
  await page.goto('/login');
  await loginPage.login('user@test.com', 'password123');
  await expect(page).toHaveURL(/dashboard/);
});

test('authenticated test', async ({ authenticatedPage }) => {
  // Already logged in
  await expect(authenticatedPage).toHaveURL(/dashboard/);
});

test('test with data', async ({ testUser, page }) => {
  await page.goto('/login');
  await page.fill('#username', testUser.username);
  await page.fill('#password', testUser.password);
});
```

## Fixture Benefits

1. **Reusability** - Write once, use everywhere
2. **Isolation** - Each test gets fresh fixtures
3. **Setup/Teardown** - Automatic cleanup
4. **Dependency Injection** - Clean test code
5. **Type Safety** - TypeScript support

## Fixture Lifecycle

```javascript
export const test = base.extend({
  myFixture: async ({ page }, use) => {
    // Setup - runs before test
    console.log('Setup');
    const data = await setupData();
    
    // Use - test runs here
    await use(data);
    
    // Teardown - runs after test
    console.log('Teardown');
    await cleanupData();
  }
});
```

## Where Fixtures Are

1. **Built-in**: `@playwright/test` package
2. **Custom**: `fixtures/test-fixtures.js` (your project)
3. **Usage**: Import in test files

This is how fixtures work in Playwright automation framework!