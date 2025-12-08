# Playwright Automation Framework

A comprehensive Playwright automation framework implementing Page Object Model pattern for UI testing.

## Project Structure

```
playwright-automation-framework/
├── pages/                  # Page Object Model classes
│   ├── BasePage.js        # Base page with common methods
│   ├── LoginPage.js       # Login page objects
│   ├── HomePage.js        # Home page objects
│   └── ProductPage.js     # Product page objects
├── tests/                 # Test specifications
│   ├── login.spec.js      # Login tests
│   ├── product.spec.js    # Product tests
│   └── e2e.spec.js        # End-to-end tests
├── utils/                 # Utility functions
│   └── TestHelper.js      # Helper methods
├── test-data/             # Test data files
│   └── testData.json      # Test data in JSON format
├── config/                # Configuration files
├── playwright.config.js   # Playwright configuration
└── package.json           # Project dependencies
```

## Features

- **Page Object Model**: Clean separation of page elements and test logic
- **Cross-browser Testing**: Support for Chrome, Firefox, Safari, and mobile
- **Parallel Execution**: Run tests in parallel for faster execution
- **Test Reports**: HTML and JUnit reports
- **Screenshots & Videos**: Capture on failures
- **Test Data Management**: JSON-based test data
- **Utility Functions**: Helper methods for common operations

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install browsers:
   ```bash
   npm run install:browsers
   ```

## Running Tests

```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# Run mobile tests
npm run test:mobile

# Debug tests
npm run test:debug

# Show test report
npm run report
```

## Writing Tests

### Page Object Example
```javascript
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.emailInput = '#email';
    this.passwordInput = '#password';
    this.loginButton = 'button[type="submit"]';
  }

  async login(email, password) {
    await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);
  }
}
```

### Test Example
```javascript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/login');
  await loginPage.login('user@test.com', 'password');
  await expect(page).toHaveURL(/dashboard/);
});
```

## Configuration

The framework supports multiple environments and browsers through `playwright.config.js`:

- **Base URL**: Configure application URL
- **Browsers**: Chrome, Firefox, Safari, Mobile
- **Retries**: Automatic retry on failures
- **Reports**: HTML and JUnit formats
- **Screenshots**: On failure capture
- **Videos**: Retain on failure

## Best Practices

1. Use Page Object Model for maintainable tests
2. Keep test data separate from test logic
3. Use meaningful test descriptions
4. Implement proper waits and assertions
5. Capture screenshots on failures
6. Run tests in parallel for efficiency