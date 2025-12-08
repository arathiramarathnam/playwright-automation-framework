export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async waitForElement(selector, timeout = 30000) {
    await this.page.waitForSelector(selector, { timeout });
  }

  async click(selector) {
    await this.page.click(selector);
  }

  async fill(selector, text) {
    await this.page.fill(selector, text);
  }

  async getText(selector) {
    return await this.page.textContent(selector);
  }

  async isVisible(selector) {
    return await this.page.isVisible(selector);
  }

  async takeScreenshot(name) {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  // Additional methods for complex interactions
  async selectOption(selector, value) {
    await this.page.selectOption(selector, value);
  }

  async check(selector) {
    await this.page.check(selector);
  }

  async uncheck(selector) {
    await this.page.uncheck(selector);
  }

  async isChecked(selector) {
    return await this.page.isChecked(selector);
  }

  async hover(selector) {
    await this.page.hover(selector);
  }

  async dragAndDrop(source, target) {
    await this.page.dragAndDrop(source, target);
  }

  async uploadFile(selector, filePath) {
    await this.page.setInputFiles(selector, filePath);
  }

  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  async rightClick(selector) {
    await this.page.click(selector, { button: 'right' });
  }

  async doubleClick(selector) {
    await this.page.dblclick(selector);
  }

  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async getElementCount(selector) {
    return await this.page.locator(selector).count();
  }

  async getAllTexts(selector) {
    return await this.page.locator(selector).allTextContents();
  }

  // Window management methods
  async maximizeWindow() {
    await this.page.setViewportSize({ width: 1920, height: 1080 });
  }

  async setWindowSize(width, height) {
    await this.page.setViewportSize({ width, height });
  }

  async getWindowSize() {
    return this.page.viewportSize();
  }
}