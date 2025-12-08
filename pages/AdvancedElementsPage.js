import { BasePage } from './BasePage.js';

export class AdvancedElementsPage extends BasePage {
  constructor(page) {
    super(page);
    // File upload
    this.fileInput = 'input[type="file"]';
    this.uploadButton = '#upload-btn';
    
    // Drag and drop
    this.dragSource = '#drag-source';
    this.dropTarget = '#drop-target';
    
    // Hover elements
    this.hoverElement = '#hover-element';
    this.tooltipElement = '.tooltip';
    
    // Date picker
    this.datePicker = '#date-picker';
    
    // Slider
    this.slider = '#price-slider';
    
    // Auto-complete
    this.autoComplete = '#autocomplete';
    this.suggestions = '.suggestion-item';
  }

  // File upload methods
  async uploadFile(filePath) {
    await this.page.setInputFiles(this.fileInput, filePath);
    await this.click(this.uploadButton);
  }

  async uploadMultipleFiles(filePaths) {
    await this.page.setInputFiles(this.fileInput, filePaths);
    await this.click(this.uploadButton);
  }

  // Drag and drop methods
  async dragAndDrop(source, target) {
    await this.page.dragAndDrop(source, target);
  }

  async dragAndDropWithCoordinates(source, targetX, targetY) {
    await this.page.locator(source).dragTo(this.page.locator('body'), {
      targetPosition: { x: targetX, y: targetY }
    });
  }

  // Hover methods
  async hoverOverElement(selector) {
    await this.page.hover(selector);
  }

  async getTooltipText() {
    await this.hoverOverElement(this.hoverElement);
    await this.waitForElement(this.tooltipElement);
    return await this.getText(this.tooltipElement);
  }

  // Date picker methods
  async selectDate(date) {
    await this.page.fill(this.datePicker, date);
  }

  async selectDateFromCalendar(day, month, year) {
    await this.click(this.datePicker);
    
    // Navigate to correct month/year
    await this.page.selectOption('.month-select', month);
    await this.page.selectOption('.year-select', year);
    
    // Click on the day
    await this.page.click(`[data-day="${day}"]`);
  }

  // Slider methods
  async setSliderValue(value) {
    await this.page.locator(this.slider).fill(value.toString());
  }

  async moveSliderBySteps(steps) {
    const slider = this.page.locator(this.slider);
    await slider.focus();
    
    for (let i = 0; i < Math.abs(steps); i++) {
      if (steps > 0) {
        await this.page.keyboard.press('ArrowRight');
      } else {
        await this.page.keyboard.press('ArrowLeft');
      }
    }
  }

  async getSliderValue() {
    return await this.page.locator(this.slider).inputValue();
  }

  // Auto-complete methods
  async typeAndSelectSuggestion(text, suggestionText) {
    await this.fill(this.autoComplete, text);
    await this.waitForElement(this.suggestions);
    
    const suggestions = await this.page.locator(this.suggestions).all();
    for (const suggestion of suggestions) {
      const suggestionContent = await suggestion.textContent();
      if (suggestionContent.includes(suggestionText)) {
        await suggestion.click();
        break;
      }
    }
  }

  async getAllSuggestions(text) {
    await this.fill(this.autoComplete, text);
    await this.waitForElement(this.suggestions);
    return await this.page.locator(this.suggestions).allTextContents();
  }

  // Keyboard actions
  async pressKey(key) {
    await this.page.keyboard.press(key);
  }

  async pressKeySequence(keys) {
    for (const key of keys) {
      await this.page.keyboard.press(key);
    }
  }

  async typeText(text) {
    await this.page.keyboard.type(text);
  }

  // Mouse actions
  async rightClick(selector) {
    await this.page.click(selector, { button: 'right' });
  }

  async doubleClick(selector) {
    await this.page.dblclick(selector);
  }

  async clickAtCoordinates(x, y) {
    await this.page.mouse.click(x, y);
  }

  // Scroll methods
  async scrollToElement(selector) {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async scrollToBottom() {
    await this.page.keyboard.press('End');
  }

  async scrollToTop() {
    await this.page.keyboard.press('Home');
  }
}