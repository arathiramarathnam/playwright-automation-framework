import { test, expect } from '@playwright/test';

test('launch Chrome browser and open URL', async ({ page }) => {
  // Browser is automatically launched by Playwright
  // Page is automatically created
  
  // Navigate to URL
  await page.goto('https://www.google.com');
  
  // Verify page loaded
  await expect(page).toHaveTitle(/Google/);
  await expect(page).toHaveURL('https://www.google.com/');
});

test('manual browser launch with specific options', async ({ browser }) => {
  // Create new context with specific options
  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    userAgent: 'Custom User Agent'
  });
  
  // Create new page
  const page = await context.newPage();
  
  // Navigate to URL
  await page.goto('https://playwright.dev');
  
  // Verify page
  await expect(page).toHaveTitle(/Playwright/);
  
  // Close context
  await context.close();
});

test('launch browser in headed mode', async ({ page }) => {
  // To run in headed mode, use: npx playwright test --headed
  
  await page.goto('https://example.com');
  await expect(page.locator('h1')).toContainText('Example Domain');
  
  // Browser will be visible when run with --headed flag
});