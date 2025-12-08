import { test, expect } from '@playwright/test';
import { MultiWindowPage } from '../pages/MultiWindowPage.js';

test.describe('Multiple Windows Tests', () => {
  let multiWindowPage;

  test.beforeEach(async ({ page }) => {
    multiWindowPage = new MultiWindowPage(page);
    await page.goto('/multi-window');
  });

  test('open and handle new tab', async ({ page }) => {
    const initialWindowCount = await multiWindowPage.getWindowCount();
    
    const newTab = await multiWindowPage.openNewTab();
    
    const newWindowCount = await multiWindowPage.getWindowCount();
    expect(newWindowCount).toBe(initialWindowCount + 1);
    
    // Work with new tab
    await newTab.waitForLoadState();
    const newTabTitle = await newTab.title();
    expect(newTabTitle).toBeTruthy();
    
    // Close new tab
    await multiWindowPage.closeWindow(newTab);
    
    const finalWindowCount = await multiWindowPage.getWindowCount();
    expect(finalWindowCount).toBe(initialWindowCount);
  });

  test('open and handle new window', async ({ page }) => {
    const newWindow = await multiWindowPage.openNewWindow();
    
    // Verify new window opened
    const windowCount = await multiWindowPage.getWindowCount();
    expect(windowCount).toBe(2);
    
    // Switch between windows
    const originalWindow = await multiWindowPage.switchToWindow(0);
    const newWindowSwitched = await multiWindowPage.switchToWindow(1);
    
    expect(originalWindow).toBe(page);
    expect(newWindowSwitched).toBe(newWindow);
    
    await multiWindowPage.closeWindow(newWindow);
  });

  test('handle popup window', async ({ page }) => {
    const popup = await multiWindowPage.openPopup();
    
    // Verify popup properties
    expect(popup).toBeTruthy();
    await popup.waitForLoadState();
    
    const popupUrl = popup.url();
    expect(popupUrl).toContain('popup');
    
    await popup.close();
  });

  test('get all window titles', async ({ page }) => {
    const newTab1 = await multiWindowPage.openNewTab();
    const newTab2 = await multiWindowPage.openNewTab();
    
    const titles = await multiWindowPage.getAllWindowTitles();
    expect(titles.length).toBe(3);
    
    // Clean up
    await multiWindowPage.closeWindow(newTab1);
    await multiWindowPage.closeWindow(newTab2);
  });

  test('switch between multiple windows', async ({ page }) => {
    const newTab1 = await multiWindowPage.openNewTab();
    const newTab2 = await multiWindowPage.openNewTab();
    
    // Switch to different windows
    const window0 = await multiWindowPage.switchToWindow(0);
    const window1 = await multiWindowPage.switchToWindow(1);
    const window2 = await multiWindowPage.switchToWindow(2);
    
    expect(window0).toBe(page);
    expect(window1).toBe(newTab1);
    expect(window2).toBe(newTab2);
    
    // Clean up
    await multiWindowPage.closeWindow(newTab1);
    await multiWindowPage.closeWindow(newTab2);
  });
});