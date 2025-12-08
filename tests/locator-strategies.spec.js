import { test, expect } from '@playwright/test';

test.describe('Playwright Locator Strategies', () => {

  test('CSS Selectors', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // ID selector
    await page.locator('#new-todo').fill('Learn Playwright');
    
    // Class selector
    await page.locator('.new-todo').press('Enter');
    
    // Attribute selector
    await page.locator('[placeholder="What needs to be done?"]').fill('Test task');
    await page.locator('[placeholder="What needs to be done?"]').press('Enter');
    
    // Descendant selector
    await page.locator('.todoapp .new-todo').fill('Another task');
    await page.locator('.todoapp .new-todo').press('Enter');
    
    // Pseudo-selectors
    await page.locator('.todo-list li:first-child').hover();
    await page.locator('.todo-list li:nth-child(2)').hover();
  });

  test('XPath Selectors', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // XPath with attributes
    await page.locator('xpath=//input[@placeholder="What needs to be done?"]').fill('XPath task');
    await page.locator('xpath=//input[@placeholder="What needs to be done?"]').press('Enter');
    
    // XPath with text
    await page.locator('xpath=//label[contains(text(), "XPath")]').isVisible();
    
    // XPath axes
    await page.locator('xpath=//input[@class="new-todo"]/parent::header').isVisible();
  });

  test('Text-based Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    await page.locator('#new-todo').fill('Text-based task');
    await page.locator('#new-todo').press('Enter');
    
    // Exact text match
    await page.getByText('Text-based task', { exact: true }).isVisible();
    
    // Partial text match
    await page.getByText('Text-based').isVisible();
    
    // Text with regex
    await page.locator('text=/Text-based/').isVisible();
  });

  test('Role-based Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Textbox role
    await page.getByRole('textbox').fill('Role-based task');
    await page.getByRole('textbox').press('Enter');
    
    // List role
    await page.getByRole('list').isVisible();
    
    // Listitem role
    await page.getByRole('listitem').first().isVisible();
  });

  test('Placeholder-based Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // By placeholder
    await page.getByPlaceholder('What needs to be done?').fill('Placeholder task');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
  });

  test('Test ID Locators', async ({ page }) => {
    await page.setContent(`
      <div>
        <input data-testid="username" placeholder="Username" />
        <input data-testid="password" type="password" placeholder="Password" />
        <button data-testid="login-btn">Login</button>
      </div>
    `);
    
    await page.getByTestId('username').fill('testuser');
    await page.getByTestId('password').fill('password');
    await page.getByTestId('login-btn').click();
  });

  test('Label-based Locators', async ({ page }) => {
    await page.setContent(`
      <form>
        <label for="email">Email Address</label>
        <input id="email" type="email" />
        <label for="subscribe">Subscribe to newsletter</label>
        <input id="subscribe" type="checkbox" />
      </form>
    `);
    
    await page.getByLabel('Email Address').fill('test@example.com');
    await page.getByLabel('Subscribe to newsletter').check();
  });

  test('Title-based Locators', async ({ page }) => {
    await page.setContent(`
      <div>
        <button title="Save document">💾</button>
        <button title="Delete item">🗑️</button>
        <img title="Profile picture" src="profile.jpg" alt="Profile" />
      </div>
    `);
    
    await page.getByTitle('Save document').click();
    await page.getByTitle('Profile picture').isVisible();
  });

  test('Alt Text Locators', async ({ page }) => {
    await page.setContent(`
      <div>
        <img src="logo.png" alt="Company Logo" />
        <img src="avatar.jpg" alt="User Avatar" />
      </div>
    `);
    
    await page.getByAltText('Company Logo').isVisible();
    await page.getByAltText('User Avatar').isVisible();
  });

  test('Chaining Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    await page.locator('#new-todo').fill('Chained task');
    await page.locator('#new-todo').press('Enter');
    
    // Chain locators
    await page.locator('.todoapp').locator('.new-todo').fill('Another chained task');
    await page.locator('.todoapp').locator('.new-todo').press('Enter');
    
    // Filter locators
    await page.locator('li').filter({ hasText: 'Chained task' }).isVisible();
  });

  test('Nth Element Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    // Add multiple tasks
    for (let i = 1; i <= 3; i++) {
      await page.locator('#new-todo').fill(`Task ${i}`);
      await page.locator('#new-todo').press('Enter');
    }
    
    // Access nth elements
    await page.locator('.todo-list li').first().hover();
    await page.locator('.todo-list li').last().hover();
    await page.locator('.todo-list li').nth(1).hover();
    
    // Count elements
    const count = await page.locator('.todo-list li').count();
    expect(count).toBe(3);
  });

  test('Has Text Locators', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    
    await page.locator('#new-todo').fill('Has text task');
    await page.locator('#new-todo').press('Enter');
    
    // Elements containing specific text
    await page.locator('li', { hasText: 'Has text' }).isVisible();
    await page.locator('div', { hasText: /task/ }).isVisible();
  });

  test('Complex Locator Combinations', async ({ page }) => {
    await page.setContent(`
      <form class="login-form">
        <input type="text" name="username" required placeholder="Username" />
        <input type="password" name="password" required placeholder="Password" />
        <button type="submit" class="btn btn-primary">Login</button>
      </form>
    `);
    
    // Multiple attributes
    await page.locator('input[type="text"][required]').fill('user');
    await page.locator('input[type="password"][required]').fill('pass');
    
    // Multiple classes
    await page.locator('.btn.btn-primary').click();
    
    // Complex combinations
    await page.locator('form.login-form input[name="username"]').fill('newuser');
  });

  test('Frame Locators', async ({ page }) => {
    await page.setContent(`
      <iframe id="my-frame" src="data:text/html,<button id='frame-btn'>Click me</button>"></iframe>
    `);
    
    // Frame locator
    const frame = page.frameLocator('#my-frame');
    await frame.locator('#frame-btn').click();
  });

  test('All Locator Methods Comparison', async ({ page }) => {
    await page.setContent(`
      <div>
        <button id="btn1" class="primary" data-testid="submit" title="Submit form">Submit</button>
        <input placeholder="Enter text" aria-label="Text input" />
        <img src="logo.png" alt="Logo" />
      </div>
    `);
    
    // Same element, different locator strategies
    const button1 = page.locator('#btn1');
    const button2 = page.locator('.primary');
    const button3 = page.getByTestId('submit');
    const button4 = page.getByTitle('Submit form');
    const button5 = page.getByText('Submit');
    const button6 = page.getByRole('button', { name: 'Submit' });
    
    // All should reference the same element
    await expect(button1).toBeVisible();
    await expect(button2).toBeVisible();
    await expect(button3).toBeVisible();
    await expect(button4).toBeVisible();
    await expect(button5).toBeVisible();
    await expect(button6).toBeVisible();
  });
});