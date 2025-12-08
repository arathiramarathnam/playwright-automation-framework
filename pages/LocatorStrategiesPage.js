import { BasePage } from './BasePage.js';

export class LocatorStrategiesPage extends BasePage {
  constructor(page) {
    super(page);
  }

  // 1. CSS Selectors
  async cssSelectorExamples() {
    // ID selector
    await this.page.locator('#username').fill('user');
    
    // Class selector
    await this.page.locator('.btn-primary').click();
    
    // Tag selector
    await this.page.locator('button').click();
    
    // Attribute selector
    await this.page.locator('[data-testid="submit"]').click();
    await this.page.locator('[type="email"]').fill('test@example.com');
    
    // Descendant selector
    await this.page.locator('form input').fill('value');
    
    // Child selector
    await this.page.locator('ul > li').first().click();
    
    // Pseudo-selectors
    await this.page.locator('input:nth-child(2)').fill('text');
    await this.page.locator('li:first-child').click();
    await this.page.locator('tr:last-child').click();
  }

  // 2. XPath Selectors
  async xpathExamples() {
    // Absolute XPath
    await this.page.locator('xpath=/html/body/div/form/input').fill('text');
    
    // Relative XPath
    await this.page.locator('xpath=//input[@id="username"]').fill('user');
    
    // XPath with text
    await this.page.locator('xpath=//button[text()="Submit"]').click();
    await this.page.locator('xpath=//a[contains(text(), "Click")]').click();
    
    // XPath with attributes
    await this.page.locator('xpath=//input[@type="password"]').fill('pass');
    await this.page.locator('xpath=//div[@class="container"]//button').click();
    
    // XPath axes
    await this.page.locator('xpath=//label[text()="Name"]/following-sibling::input').fill('John');
    await this.page.locator('xpath=//input[@id="email"]/parent::div').click();
  }

  // 3. Text-based Locators
  async textBasedExamples() {
    // Exact text match
    await this.page.getByText('Submit').click();
    await this.page.getByText('Login', { exact: true }).click();
    
    // Partial text match
    await this.page.getByText('Click here').click();
    
    // Case insensitive
    await this.page.getByText('SUBMIT', { exact: false }).click();
    
    // Text with regex
    await this.page.locator('text=/Submit|Login/').click();
  }

  // 4. Role-based Locators
  async roleBasedExamples() {
    // Button role
    await this.page.getByRole('button', { name: 'Submit' }).click();
    await this.page.getByRole('button', { name: /submit/i }).click();
    
    // Link role
    await this.page.getByRole('link', { name: 'Home' }).click();
    
    // Textbox role
    await this.page.getByRole('textbox', { name: 'Username' }).fill('user');
    
    // Checkbox role
    await this.page.getByRole('checkbox', { name: 'Agree' }).check();
    
    // Radio role
    await this.page.getByRole('radio', { name: 'Male' }).check();
    
    // Combobox role
    await this.page.getByRole('combobox', { name: 'Country' }).selectOption('USA');
    
    // Heading role
    await this.page.getByRole('heading', { name: 'Welcome' }).isVisible();
  }

  // 5. Label-based Locators
  async labelBasedExamples() {
    // By label text
    await this.page.getByLabel('Username').fill('user');
    await this.page.getByLabel('Password').fill('pass');
    await this.page.getByLabel('Remember me').check();
    
    // Case insensitive label
    await this.page.getByLabel('EMAIL', { exact: false }).fill('test@example.com');
  }

  // 6. Placeholder-based Locators
  async placeholderBasedExamples() {
    // By placeholder text
    await this.page.getByPlaceholder('Enter username').fill('user');
    await this.page.getByPlaceholder('Search...').fill('query');
    
    // Partial placeholder match
    await this.page.getByPlaceholder('Enter your').fill('value');
  }

  // 7. Test ID Locators
  async testIdExamples() {
    // By test ID
    await this.page.getByTestId('login-button').click();
    await this.page.getByTestId('username-input').fill('user');
    await this.page.getByTestId('submit-form').click();
  }

  // 8. Title-based Locators
  async titleBasedExamples() {
    // By title attribute
    await this.page.getByTitle('Close dialog').click();
    await this.page.getByTitle('Save document').click();
  }

  // 9. Alt Text Locators
  async altTextExamples() {
    // By alt text for images
    await this.page.getByAltText('Profile picture').click();
    await this.page.getByAltText('Company logo').isVisible();
  }

  // 10. Chaining Locators
  async chainingExamples() {
    // Chain multiple locators
    await this.page.locator('.form-container').locator('#username').fill('user');
    await this.page.locator('form').getByRole('button', { name: 'Submit' }).click();
    
    // Filter locators
    await this.page.locator('button').filter({ hasText: 'Submit' }).click();
    await this.page.locator('div').filter({ has: this.page.locator('input') }).click();
  }

  // 11. Nth Element Locators
  async nthElementExamples() {
    // First, last, nth
    await this.page.locator('button').first().click();
    await this.page.locator('button').last().click();
    await this.page.locator('button').nth(2).click();
    
    // All elements
    const buttons = await this.page.locator('button').all();
    for (const button of buttons) {
      await button.click();
    }
  }

  // 12. Has Text Locators
  async hasTextExamples() {
    // Elements containing specific text
    await this.page.locator('div', { hasText: 'Welcome' }).click();
    await this.page.locator('span', { hasText: /\d+/ }).click();
  }

  // 13. Visibility-based Locators
  async visibilityBasedExamples() {
    // Visible elements only
    await this.page.locator('button:visible').click();
    
    // Hidden elements
    await this.page.locator('div:hidden').isHidden();
  }

  // 14. Frame Locators
  async frameLocatorExamples() {
    // Inside iframe
    const frame = this.page.frameLocator('#my-frame');
    await frame.locator('#button').click();
    await frame.getByText('Submit').click();
  }

  // 15. Shadow DOM Locators
  async shadowDomExamples() {
    // Pierce shadow DOM
    await this.page.locator('pierce=#shadow-button').click();
  }

  // 16. Complex Locator Combinations
  async complexExamples() {
    // Multiple conditions
    await this.page.locator('input[type="text"][required]').fill('value');
    
    // Sibling navigation
    await this.page.locator('label:has-text("Name") + input').fill('John');
    
    // Parent-child relationships
    await this.page.locator('form:has(input[type="email"]) button').click();
    
    // Multiple classes
    await this.page.locator('.btn.btn-primary.active').click();
  }
}