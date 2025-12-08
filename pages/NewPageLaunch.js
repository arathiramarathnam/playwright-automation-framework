import { test, expect } from '@playwright/test';

// Define a class to encapsulate page interactions
class MyPage {
  constructor(page) {
    this.page = page;
    this.openNewTabButton = page.locator('#open-new-tab-button'); // Assuming an element with this ID
  }

  async click(locator) {
    await locator.click();
  }

  async openNewTab() {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.click(this.openNewTabButton)
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }
}

test('should open a new tab and verify its content', async ({ page }) => {
  const myPage = new MyPage(page);

  // Navigate to a page with a button that opens a new tab
  await page.goto('https://www.example.com/some-page-with-new-tab-button'); // Replace with your actual URL

  // Open the new tab using the custom function
  const newTab = await myPage.openNewTab();

  // Assertions on the new tab
  await expect(newTab).toHaveURL('https://www.example.com/new-tab-content'); // Verify the URL of the new tab
  await expect(newTab.locator('h1')).toHaveText('Welcome to the New Tab!'); // Verify content in the new tab
});