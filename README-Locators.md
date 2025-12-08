# Playwright Locator Strategies Guide

## 1. **CSS Selectors**
```javascript
// ID selector
page.locator('#username')

// Class selector
page.locator('.btn-primary')

// Tag selector
page.locator('button')

// Attribute selector
page.locator('[data-testid="submit"]')
page.locator('[type="email"]')

// Descendant selector
page.locator('form input')

// Child selector
page.locator('ul > li')

// Pseudo-selectors
page.locator('input:nth-child(2)')
page.locator('li:first-child')
page.locator('tr:last-child')
```

## 2. **XPath Selectors**
```javascript
// Relative XPath
page.locator('xpath=//input[@id="username"]')

// XPath with text
page.locator('xpath=//button[text()="Submit"]')
page.locator('xpath=//a[contains(text(), "Click")]')

// XPath with attributes
page.locator('xpath=//input[@type="password"]')

// XPath axes
page.locator('xpath=//label[text()="Name"]/following-sibling::input')
page.locator('xpath=//input[@id="email"]/parent::div')
```

## 3. **Text-based Locators**
```javascript
// Exact text match
page.getByText('Submit')
page.getByText('Login', { exact: true })

// Partial text match
page.getByText('Click here')

// Text with regex
page.locator('text=/Submit|Login/')
```

## 4. **Role-based Locators**
```javascript
// Button role
page.getByRole('button', { name: 'Submit' })
page.getByRole('button', { name: /submit/i })

// Link role
page.getByRole('link', { name: 'Home' })

// Textbox role
page.getByRole('textbox', { name: 'Username' })

// Checkbox role
page.getByRole('checkbox', { name: 'Agree' })

// Radio role
page.getByRole('radio', { name: 'Male' })

// Combobox role
page.getByRole('combobox', { name: 'Country' })
```

## 5. **Label-based Locators**
```javascript
// By label text
page.getByLabel('Username')
page.getByLabel('Password')
page.getByLabel('Remember me')
```

## 6. **Placeholder-based Locators**
```javascript
// By placeholder text
page.getByPlaceholder('Enter username')
page.getByPlaceholder('Search...')
```

## 7. **Test ID Locators**
```javascript
// By test ID (recommended for automation)
page.getByTestId('login-button')
page.getByTestId('username-input')
```

## 8. **Title-based Locators**
```javascript
// By title attribute
page.getByTitle('Close dialog')
page.getByTitle('Save document')
```

## 9. **Alt Text Locators**
```javascript
// By alt text for images
page.getByAltText('Profile picture')
page.getByAltText('Company logo')
```

## 10. **Chaining Locators**
```javascript
// Chain multiple locators
page.locator('.form-container').locator('#username')
page.locator('form').getByRole('button', { name: 'Submit' })

// Filter locators
page.locator('button').filter({ hasText: 'Submit' })
page.locator('div').filter({ has: page.locator('input') })
```

## 11. **Nth Element Locators**
```javascript
// First, last, nth
page.locator('button').first()
page.locator('button').last()
page.locator('button').nth(2)

// All elements
const buttons = await page.locator('button').all()
```

## 12. **Has Text Locators**
```javascript
// Elements containing specific text
page.locator('div', { hasText: 'Welcome' })
page.locator('span', { hasText: /\d+/ })
```

## 13. **Frame Locators**
```javascript
// Inside iframe
const frame = page.frameLocator('#my-frame')
await frame.locator('#button').click()
```

## 14. **Shadow DOM Locators**
```javascript
// Pierce shadow DOM
page.locator('pierce=#shadow-button')
```

## **Best Practices**

### **Priority Order (Recommended)**
1. **getByTestId()** - Most reliable for automation
2. **getByRole()** - Semantic and accessible
3. **getByLabel()** - Good for form elements
4. **getByPlaceholder()** - For input fields
5. **getByText()** - For visible text elements
6. **CSS Selectors** - When semantic locators aren't available
7. **XPath** - Last resort for complex scenarios

### **Examples by Element Type**

#### **Buttons**
```javascript
page.getByRole('button', { name: 'Submit' })     // Best
page.getByTestId('submit-btn')                   // Good
page.locator('#submit-button')                   // OK
```

#### **Input Fields**
```javascript
page.getByLabel('Username')                      // Best
page.getByPlaceholder('Enter username')          // Good
page.getByTestId('username-input')               // Good
page.locator('#username')                        // OK
```

#### **Links**
```javascript
page.getByRole('link', { name: 'Home' })         // Best
page.getByText('Home')                           // Good
page.locator('a[href="/home"]')                  // OK
```

#### **Form Elements**
```javascript
page.getByLabel('Email')                         // Best
page.getByRole('textbox', { name: 'Email' })     // Good
page.locator('input[type="email"]')              // OK
```

## **Running Locator Tests**
```bash
# Run locator strategy tests
npx playwright test locator-strategies.spec.js

# Run with debug mode
npx playwright test locator-strategies.spec.js --debug
```