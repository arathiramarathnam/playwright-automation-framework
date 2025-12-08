import { BasePage } from './BasePage.js';

export class MultiWindowPage extends BasePage {
  constructor(page) {
    super(page);
    this.openNewTabButton = '#open-new-tab';
    this.openNewWindowButton = '#open-new-window';
    this.openPopupButton = '#open-popup';
  }

  // Multiple window/tab handling
  async openNewTab() {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.click(this.openNewTabButton)
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async openNewWindow() {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.click(this.openNewWindowButton)
    ]);
    await newPage.waitForLoadState();
    return newPage;
  }

  async openPopup() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.click(this.openPopupButton)
    ]);
    await popup.waitForLoadState();
    return popup;
  }

  async switchToWindow(windowIndex) {
    const pages = this.page.context().pages();
    if (windowIndex < pages.length) {
      await pages[windowIndex].bringToFront();
      return pages[windowIndex];
    }
    throw new Error(`Window index ${windowIndex} not found`);
  }

  async closeWindow(page) {
    await page.close();
  }

  async getAllWindowTitles() {
    const pages = this.page.context().pages();
    const titles = [];
    for (const page of pages) {
      titles.push(await page.title());
    }
    return titles;
  }

  async getWindowCount() {
    return this.page.context().pages().length;
  }
}