export class ElementHelper {
  
  // Wait for multiple elements
  static async waitForElements(page, selectors, timeout = 30000) {
    const promises = selectors.map(selector => 
      page.waitForSelector(selector, { timeout })
    );
    return Promise.all(promises);
  }

  // Check if element exists without waiting
  static async elementExists(page, selector) {
    try {
      await page.locator(selector).first().waitFor({ timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  // Get element count
  static async getElementCount(page, selector) {
    return await page.locator(selector).count();
  }

  // Wait for element to disappear
  static async waitForElementToDisappear(page, selector, timeout = 30000) {
    await page.waitForSelector(selector, { state: 'detached', timeout });
  }

  // Get all text contents from multiple elements
  static async getAllTexts(page, selector) {
    return await page.locator(selector).allTextContents();
  }

  // Click element by text content
  static async clickByText(page, text) {
    await page.getByText(text).click();
  }

  // Click element by role and name
  static async clickByRole(page, role, name) {
    await page.getByRole(role, { name }).click();
  }

  // Fill form with data object
  static async fillForm(page, formData) {
    for (const [selector, value] of Object.entries(formData)) {
      await page.fill(selector, value);
    }
  }

  // Take element screenshot
  static async takeElementScreenshot(page, selector, filename) {
    await page.locator(selector).screenshot({ path: `screenshots/${filename}.png` });
  }

  // Highlight element (for debugging)
  static async highlightElement(page, selector) {
    await page.locator(selector).evaluate(element => {
      element.style.border = '3px solid red';
      element.style.backgroundColor = 'yellow';
    });
  }

  // Remove highlight from element
  static async removeHighlight(page, selector) {
    await page.locator(selector).evaluate(element => {
      element.style.border = '';
      element.style.backgroundColor = '';
    });
  }

  // Get element attributes
  static async getElementAttributes(page, selector) {
    return await page.locator(selector).evaluate(element => {
      const attrs = {};
      for (const attr of element.attributes) {
        attrs[attr.name] = attr.value;
      }
      return attrs;
    });
  }

  // Check if element is enabled
  static async isElementEnabled(page, selector) {
    return await page.locator(selector).isEnabled();
  }

  // Check if element is editable
  static async isElementEditable(page, selector) {
    return await page.locator(selector).isEditable();
  }

  // Get element bounding box
  static async getElementBoundingBox(page, selector) {
    return await page.locator(selector).boundingBox();
  }

  // Scroll element into view
  static async scrollIntoView(page, selector) {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  // Wait for element to be stable (not moving)
  static async waitForElementStable(page, selector, timeout = 5000) {
    await page.locator(selector).waitFor({ state: 'visible' });
    
    let previousBox = await page.locator(selector).boundingBox();
    const startTime = Date.now();
    
    while (Date.now() - startTime < timeout) {
      await page.waitForTimeout(100);
      const currentBox = await page.locator(selector).boundingBox();
      
      if (JSON.stringify(previousBox) === JSON.stringify(currentBox)) {
        return true;
      }
      
      previousBox = currentBox;
    }
    
    return false;
  }
}