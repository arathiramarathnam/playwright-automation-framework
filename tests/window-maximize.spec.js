import { test, expect } from '@playwright/test';

test('maximize browser window - Method 1: Viewport', async ({ page }) => {
  // Set viewport to full screen size
  await page.setViewportSize({ width: 1920, height: 1080 });
  
  await page.goto('https://example.com');
  
  // Verify viewport size
  const viewportSize = page.viewportSize();
  expect(viewportSize.width).toBe(1920);
  expect(viewportSize.height).toBe(1080);
});

test('maximize browser window - Method 2: Context', async ({ browser }) => {
  // Create context with maximized viewport
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();
  await page.goto('https://example.com');
  
  await context.close();
});

test('maximize browser window - Method 3: No viewport (full screen)', async ({ browser }) => {
  // Create context without viewport (uses full screen)
  const context = await browser.newContext({
    viewport: null
  });
  
  const page = await context.newPage();
  await page.goto('https://example.com');
  
  await context.close();
});

test('get screen dimensions and maximize', async ({ page }) => {
  // Get screen dimensions
  const screenSize = await page.evaluate(() => {
    return {
      width: screen.width,
      height: screen.height
    };
  });
  
  // Set viewport to screen size
  await page.setViewportSize(screenSize);
  
  await page.goto('https://example.com');
  
  console.log(`Screen maximized to: ${screenSize.width}x${screenSize.height}`);
});