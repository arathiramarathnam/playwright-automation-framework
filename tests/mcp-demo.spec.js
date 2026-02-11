import { test, expect } from '@playwright/test';
import { MCPUIHelper } from '../utils/mcp-ui-helper.js';

/**
 * Example: Using MCP for UI Automation
 * This test demonstrates how MCP assists in test development
 */

test.describe('MCP-Assisted UI Automation @mcp @demo', () => {
  let mcpHelper;

  test.beforeEach(async ({ page }) => {
    mcpHelper = new MCPUIHelper(page);
  });

  test('Example 1: MCP discovers page elements @smoke', async ({ page }) => {
    await page.goto('https://example.com');
    
    // MCP discovers all interactive elements
    const elements = await mcpHelper.discoverPageElements();
    console.log('MCP discovered elements:', elements.length);
    
    // MCP suggests best locators
    const locators = await mcpHelper.suggestLocators('submit');
    console.log('MCP suggested locators:', locators);
    
    // Use MCP's top suggestion
    if (locators.length > 0) {
      const bestLocator = locators[0];
      console.log('Using:', bestLocator.code);
    }
  });

  test('Example 2: MCP generates test data @regression', async ({ page }) => {
    await page.goto('/gpl/quote/new');
    
    // MCP analyzes form and generates valid test data
    const testData = await mcpHelper.generateFormData();
    console.log('MCP generated test data:', testData);
    
    // Use generated data to fill form
    for (const [field, value] of Object.entries(testData)) {
      const input = page.locator(`[name="${field}"]`);
      if (await input.count() > 0) {
        await input.fill(value);
      }
    }
  });

  test('Example 3: MCP smart wait strategies @e2e', async ({ page }) => {
    await page.goto('/gpl/quote/new');
    
    // Fill form
    await page.fill('[name="applicantName"]', 'Test Company');
    await page.fill('[name="coverageAmount"]', '1000000');
    
    // MCP suggests optimal wait strategy
    const waitStrategies = await mcpHelper.suggestWaitStrategy('submit');
    console.log('MCP suggested wait strategies:', waitStrategies);
    
    // Click submit with smart wait
    await page.click('button[type="submit"]');
    await mcpHelper.smartWait({ waitFor: 'api' });
    
    // Verify success
    await expect(page.locator('.success-message')).toBeVisible();
  });

  test('Example 4: MCP accessibility analysis @a11y', async ({ page }) => {
    await page.goto('/gpl/quote/new');
    
    // MCP analyzes page for accessibility issues
    const a11yIssues = await mcpHelper.analyzeAccessibility();
    
    console.log('MCP found accessibility issues:', a11yIssues.length);
    a11yIssues.forEach(issue => {
      console.log(`- ${issue.type}: ${issue.fix}`);
    });
    
    // Assert no critical a11y issues
    const criticalIssues = a11yIssues.filter(i => i.severity === 'high');
    expect(criticalIssues.length).toBe(0);
  });

  test('Example 5: MCP debugging assistance @debug', async ({ page }) => {
    await page.goto('/gpl/quote/new');
    
    try {
      // Attempt action that might fail
      await page.click('#submit-button', { timeout: 5000 });
    } catch (error) {
      // MCP captures page state for debugging
      const pageState = await mcpHelper.capturePageState();
      console.log('MCP captured page state:', pageState);
      
      // MCP suggests alternative locators
      const alternatives = await mcpHelper.suggestLocators('submit');
      console.log('MCP suggests trying:', alternatives[0]?.code);
      
      // Retry with MCP suggestion
      if (alternatives.length > 0) {
        // Use alternative locator strategy
        await page.getByRole('button', { name: /submit/i }).click();
      }
    }
  });
});

/**
 * Real-world Example: GPL Canada Quote Creation with MCP
 */
test.describe('GPL Canada - MCP Enhanced Tests @gpl @canada', () => {
  let mcpHelper;

  test.beforeEach(async ({ page }) => {
    mcpHelper = new MCPUIHelper(page);
    await page.goto('/gpl/quote/new');
  });

  test('Create GPL quote with MCP-generated data @smoke @priority:high', async ({ page }) => {
    // Step 1: MCP generates valid test data
    const formData = await mcpHelper.generateFormData();
    console.log('MCP generated GPL quote data:', formData);

    // Step 2: MCP discovers form elements
    const elements = await mcpHelper.discoverPageElements();
    const formElements = elements.filter(el => 
      el.tag === 'input' || el.tag === 'select'
    );
    console.log('MCP found form fields:', formElements.length);

    // Step 3: Fill form with MCP-suggested locators
    const applicantNameLocators = await mcpHelper.suggestLocators('applicant name');
    if (applicantNameLocators.length > 0) {
      await page.getByLabel('Applicant Name').fill('Acme Insurance Corp');
    }

    await page.getByLabel('Business Type').selectOption('Manufacturing');
    await page.getByLabel('Coverage Amount').fill('1000000');
    await page.getByLabel('Province').selectOption('ON');
    await page.getByLabel('Postal Code').fill('M5H 2N2');

    // Step 4: Submit with MCP smart wait
    await page.getByRole('button', { name: 'Calculate Premium' }).click();
    await mcpHelper.smartWait({ waitFor: 'api', timeout: 10000 });

    // Step 5: Verify with MCP-discovered elements
    const premiumElement = await mcpHelper.suggestLocators('premium');
    await expect(page.locator('[data-testid="calculated-premium"]')).toBeVisible();

    // Step 6: Submit quote
    await page.getByRole('button', { name: 'Submit Quote' }).click();
    await mcpHelper.smartWait({ waitFor: 'networkidle' });

    // Step 7: Verify success
    await expect(page).toHaveURL(/\/gpl\/quote\/\d+/);
    await expect(page.getByText('Quote created successfully')).toBeVisible();
  });

  test('MCP-assisted form validation testing @regression', async ({ page }) => {
    // MCP analyzes required fields
    const formData = await mcpHelper.generateFormData();
    const requiredFields = Object.entries(formData)
      .filter(([_, meta]) => meta.required)
      .map(([name, _]) => name);

    console.log('MCP identified required fields:', requiredFields);

    // Try to submit without filling required fields
    await page.getByRole('button', { name: 'Submit Quote' }).click();

    // MCP suggests checking for validation messages
    const validationLocators = await mcpHelper.suggestLocators('error');
    console.log('MCP suggests checking:', validationLocators);

    // Verify validation errors appear
    await expect(page.locator('[role="alert"]')).toBeVisible();
    
    // Verify each required field has error
    for (const field of requiredFields) {
      const errorMsg = page.locator(`[data-field="${field}"] .error-message`);
      if (await errorMsg.count() > 0) {
        await expect(errorMsg).toBeVisible();
      }
    }
  });

  test('MCP accessibility check for GPL form @a11y @priority:medium', async ({ page }) => {
    // MCP performs accessibility analysis
    const a11yIssues = await mcpHelper.analyzeAccessibility();
    
    // Log issues for review
    console.log('=== MCP Accessibility Report ===');
    console.log(`Total issues found: ${a11yIssues.length}`);
    
    const grouped = a11yIssues.reduce((acc, issue) => {
      acc[issue.severity] = (acc[issue.severity] || 0) + 1;
      return acc;
    }, {});
    
    console.log('By severity:', grouped);
    
    // Detailed report
    a11yIssues.forEach((issue, index) => {
      console.log(`\n${index + 1}. ${issue.type} (${issue.severity})`);
      console.log(`   Element: ${issue.element}`);
      console.log(`   Fix: ${issue.fix}`);
    });

    // Assert no high severity issues
    const highSeverity = a11yIssues.filter(i => i.severity === 'high');
    expect(highSeverity.length).toBe(0);
  });

  test('MCP debugging - handle dynamic elements @debug', async ({ page }) => {
    // Fill initial form
    await page.getByLabel('Applicant Name').fill('Test Company');
    await page.getByLabel('Business Type').selectOption('Manufacturing');

    // MCP captures state before action
    const stateBefore = await mcpHelper.capturePageState();
    console.log('Page state before action:', stateBefore.url);

    // Trigger dynamic content load
    await page.getByLabel('Coverage Amount').fill('1000000');
    await page.getByRole('button', { name: 'Calculate Premium' }).click();

    // MCP suggests appropriate wait
    await mcpHelper.smartWait({ waitFor: 'api' });

    // MCP discovers new elements that appeared
    const stateAfter = await mcpHelper.capturePageState();
    const newElements = stateAfter.elements.filter(el => 
      !stateBefore.elements.some(before => before.testId === el.testId)
    );

    console.log('MCP detected new elements:', newElements.length);
    newElements.forEach(el => {
      console.log(`- ${el.tag}: ${el.text || el.testId}`);
    });

    // Verify premium calculation result appeared
    await expect(page.locator('[data-testid="calculated-premium"]')).toBeVisible();
  });
});

/**
 * MCP Prompt Examples (use in comments for AI assistance)
 */

// @mcp-prompt: Generate Page Object for GPL Quote page
// @mcp-prompt: Suggest best locator for "Submit Quote" button
// @mcp-prompt: Generate test data for Canadian insurance form
// @mcp-prompt: Debug why element is not found
// @mcp-prompt: Optimize this test for better performance
// @mcp-prompt: Add accessibility checks to this test
// @mcp-prompt: Convert this user story to test: "As a user, I want to..."
