# Playwright Tags and Test Execution Guide

## a) Using Tags in Tests

### **Tag Syntax**
```javascript
test('test name @smoke @regression @priority:high @jira:LOGIN-001', async ({ page }) => {
  // test code
});
```

### **Common Tag Categories**
- **Test Type**: `@smoke`, `@regression`, `@e2e`
- **Priority**: `@priority:critical`, `@priority:high`, `@priority:medium`, `@priority:low`
- **JIRA ID**: `@jira:LOGIN-001`, `@jira:PROD-123`
- **Feature**: `@auth`, `@payment`, `@profile`
- **Browser**: `@chrome-only`, `@mobile-only`

## b) Commands to Run Tests

### **Run by Tags (Proper Playwright Way)**
```bash
# Run smoke tests
npx playwright test --grep @smoke

# Run regression tests
npx playwright test --grep @regression

# Run by priority
npx playwright test --grep @priority:critical

# Run by JIRA ID
npx playwright test --grep @jira:LOGIN-001

# Multiple tags (AND)
npx playwright test --grep "@smoke.*@priority:high"

# Multiple tags (OR)
npx playwright test --grep "@smoke|@regression"

# Exclude tags
npx playwright test --grep-invert @slow

# Run by custom tags
npx playwright test --grep @p0
npx playwright test --grep @sanity
npx playwright test --grep @auth
```

### **Run Specific Tests**
```bash
# Run specific file
npx playwright test login.spec.js

# Run specific test
npx playwright test --grep "successful login"

# Run only tests marked with test.only
npx playwright test

# Run specific describe block
npx playwright test --grep "Login Tests"
```

## c) Multiple Browsers

### **Run All Browsers**
```bash
# All configured browsers
npm run test:all-browsers
npx playwright test --project=chromium --project=firefox --project=webkit

# Specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=mobile-chrome

# Multiple specific browsers
npx playwright test --project=chromium --project=firefox
```

### **Browser Configuration**
```javascript
// playwright.config.js
projects: [
  { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } }
]
```

## d) Group Tests and Only One Test

### **Test Grouping**
```javascript
test.describe('User Management Tests', () => {
  test.describe('Authentication Group', () => {
    test('login test', async ({ page }) => {});
    test('logout test', async ({ page }) => {});
  });
  
  test.describe('Profile Group', () => {
    test('view profile', async ({ page }) => {});
    test('edit profile', async ({ page }) => {});
  });
});
```

### **Run Only Specific Tests**
```javascript
// Run only this test
test.only('critical test', async ({ page }) => {});

// Skip this test
test.skip('broken test', async ({ page }) => {});

// Skip entire group
test.describe.skip('Maintenance Tests', () => {});

// Conditional skip
test('Chrome only', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Chrome only');
});
```

### **Run Commands for Groups**
```bash
# Run specific describe block
npx playwright test --grep "Authentication Group"

# Run only tests (test.only)
npx playwright test

# Run with specific browser condition
npx playwright test --project=chromium --grep "Chrome only"
```

## **Advanced Commands**

### **Parallel Execution**
```bash
# Run in parallel (default)
npx playwright test

# Run serially
npx playwright test --workers=1

# Specific worker count
npx playwright test --workers=4
```

### **Debug and UI Mode**
```bash
# Debug mode
npx playwright test --debug

# UI mode
npx playwright test --ui

# Headed mode
npx playwright test --headed

# Trace viewer
npx playwright show-trace trace.zip
```

### **Reporting**
```bash
# Generate HTML report
npx playwright test --reporter=html

# Show report
npx playwright show-report

# Multiple reporters
npx playwright test --reporter=html,junit
```

### **Environment Variables**
```bash
# Set base URL
BASE_URL=https://staging.example.com npx playwright test

# Set environment
NODE_ENV=production npx playwright test

# Custom config
npx playwright test --config=playwright.staging.config.js
```

## **Complete Example Commands**

```bash
# Smoke tests on Chrome only
npx playwright test --grep @smoke --project=chromium

# Critical priority tests on all browsers
npx playwright test --grep @priority:critical --project=chromium --project=firefox

# Regression tests excluding slow ones
npx playwright test --grep @regression --grep-invert @slow

# Specific JIRA ticket tests in headed mode
npx playwright test --grep @jira:LOGIN-001 --headed

# All authentication tests in debug mode
npx playwright test --grep @auth --debug
```