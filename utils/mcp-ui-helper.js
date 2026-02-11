/**
 * MCP Helper for UI Automation
 * Provides intelligent assistance for Playwright test development
 */

export class MCPUIHelper {
  constructor(page) {
    this.page = page;
  }

  /**
   * Discover all interactive elements on the page
   * MCP uses this to understand page structure
   */
  async discoverPageElements() {
    return await this.page.evaluate(() => {
      const elements = [];
      const selectors = [
        '[data-testid]',
        '[aria-label]',
        'button',
        'input',
        'select',
        'textarea',
        'a[href]',
        '[role="button"]',
        '[role="link"]'
      ];

      document.querySelectorAll(selectors.join(', ')).forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {  // Only visible elements
          elements.push({
            tag: el.tagName.toLowerCase(),
            testId: el.getAttribute('data-testid'),
            ariaLabel: el.getAttribute('aria-label'),
            role: el.getAttribute('role'),
            text: el.textContent?.trim().substring(0, 100),
            type: el.type,
            name: el.name,
            id: el.id,
            classes: Array.from(el.classList),
            placeholder: el.placeholder,
            value: el.value
          });
        }
      });
      return elements;
    });
  }

  /**
   * Generate multiple locator strategies for an element
   * MCP ranks them by reliability
   */
  async suggestLocators(elementDescription) {
    const elements = await this.discoverPageElements();
    const matches = elements.filter(el => 
      el.text?.toLowerCase().includes(elementDescription.toLowerCase()) ||
      el.ariaLabel?.toLowerCase().includes(elementDescription.toLowerCase()) ||
      el.placeholder?.toLowerCase().includes(elementDescription.toLowerCase())
    );

    const suggestions = [];
    matches.forEach(el => {
      // Priority 1: Semantic locators (most stable)
      if (el.role && el.text) {
        suggestions.push({
          priority: 1,
          strategy: 'role',
          code: `page.getByRole('${el.role}', { name: '${el.text}' })`,
          reliability: 'High - Semantic and accessible'
        });
      }
      if (el.ariaLabel) {
        suggestions.push({
          priority: 1,
          strategy: 'label',
          code: `page.getByLabel('${el.ariaLabel}')`,
          reliability: 'High - Accessible label'
        });
      }
      if (el.testId) {
        suggestions.push({
          priority: 1,
          strategy: 'testid',
          code: `page.getByTestId('${el.testId}')`,
          reliability: 'High - Dedicated test attribute'
        });
      }

      // Priority 2: Text-based (good stability)
      if (el.text && el.text.length < 50) {
        suggestions.push({
          priority: 2,
          strategy: 'text',
          code: `page.getByText('${el.text}')`,
          reliability: 'Medium - Text may change'
        });
      }
      if (el.placeholder) {
        suggestions.push({
          priority: 2,
          strategy: 'placeholder',
          code: `page.getByPlaceholder('${el.placeholder}')`,
          reliability: 'Medium - Placeholder may change'
        });
      }

      // Priority 3: CSS/ID (lower stability)
      if (el.id) {
        suggestions.push({
          priority: 3,
          strategy: 'id',
          code: `page.locator('#${el.id}')`,
          reliability: 'Low - IDs may be dynamic'
        });
      }
    });

    return suggestions.sort((a, b) => a.priority - b.priority);
  }

  /**
   * Smart wait strategy based on page behavior
   * MCP analyzes network activity and suggests appropriate waits
   */
  async smartWait(options = {}) {
    const { waitFor = 'networkidle', timeout = 30000 } = options;
    
    try {
      await this.page.waitForLoadState('domcontentloaded');
      
      if (waitFor === 'networkidle') {
        await this.page.waitForLoadState('networkidle', { timeout: 5000 });
      } else if (waitFor === 'api') {
        await this.page.waitForResponse(resp => 
          resp.url().includes('/api/') && resp.status() === 200,
          { timeout }
        );
      }
    } catch (error) {
      console.log('Smart wait completed with timeout - continuing test');
    }
  }

  /**
   * Generate test data based on form field analysis
   * MCP reads validation rules and creates valid data
   */
  async generateFormData() {
    const formData = await this.page.evaluate(() => {
      const data = {};
      const inputs = document.querySelectorAll('input, select, textarea');
      
      inputs.forEach(input => {
        const name = input.name || input.id;
        if (!name) return;

        const type = input.type;
        const required = input.required;
        const pattern = input.pattern;
        const min = input.min;
        const max = input.max;
        const maxLength = input.maxLength;

        data[name] = {
          type,
          required,
          pattern,
          min,
          max,
          maxLength,
          placeholder: input.placeholder,
          label: input.labels?.[0]?.textContent
        };
      });
      
      return data;
    });

    // Generate sample data based on field metadata
    const generatedData = {};
    for (const [name, meta] of Object.entries(formData)) {
      generatedData[name] = this.generateFieldValue(name, meta);
    }

    return generatedData;
  }

  /**
   * Generate value for a specific field type
   */
  generateFieldValue(fieldName, metadata) {
    const name = fieldName.toLowerCase();
    
    // Email fields
    if (name.includes('email') || metadata.type === 'email') {
      return 'test.user@example.com';
    }
    
    // Phone fields
    if (name.includes('phone') || name.includes('tel')) {
      return '416-555-0123';  // Canadian format
    }
    
    // Postal code (Canadian)
    if (name.includes('postal') || name.includes('zip')) {
      return 'M5H 2N2';
    }
    
    // Date fields
    if (metadata.type === 'date' || name.includes('date')) {
      const future = new Date();
      future.setDate(future.getDate() + 30);
      return future.toISOString().split('T')[0];
    }
    
    // Number fields
    if (metadata.type === 'number') {
      const min = parseInt(metadata.min) || 1;
      const max = parseInt(metadata.max) || 1000000;
      return Math.floor((min + max) / 2).toString();
    }
    
    // Text fields
    if (name.includes('name')) {
      return 'Test Company Ltd';
    }
    
    if (name.includes('address')) {
      return '123 Main Street';
    }
    
    if (name.includes('city')) {
      return 'Toronto';
    }
    
    // Default
    return 'Test Value';
  }

  /**
   * Analyze page for accessibility issues
   * MCP suggests a11y improvements
   */
  async analyzeAccessibility() {
    return await this.page.evaluate(() => {
      const issues = [];
      
      // Check for images without alt text
      document.querySelectorAll('img:not([alt])').forEach(img => {
        issues.push({
          type: 'missing-alt',
          element: img.outerHTML.substring(0, 100),
          severity: 'high',
          fix: 'Add alt attribute to image'
        });
      });
      
      // Check for buttons without accessible names
      document.querySelectorAll('button:not([aria-label])').forEach(btn => {
        if (!btn.textContent?.trim()) {
          issues.push({
            type: 'missing-button-label',
            element: btn.outerHTML.substring(0, 100),
            severity: 'high',
            fix: 'Add aria-label or text content to button'
          });
        }
      });
      
      // Check for form inputs without labels
      document.querySelectorAll('input:not([aria-label])').forEach(input => {
        if (!input.labels || input.labels.length === 0) {
          issues.push({
            type: 'missing-input-label',
            element: input.outerHTML.substring(0, 100),
            severity: 'medium',
            fix: 'Add label element or aria-label attribute'
          });
        }
      });
      
      return issues;
    });
  }

  /**
   * Capture page state for debugging
   * MCP uses this for failure analysis
   */
  async capturePageState() {
    const state = {
      url: this.page.url(),
      title: await this.page.title(),
      elements: await this.discoverPageElements(),
      console: [],
      network: [],
      timestamp: new Date().toISOString()
    };

    return state;
  }

  /**
   * Suggest optimal wait strategy for an action
   */
  async suggestWaitStrategy(action) {
    const strategies = [
      {
        name: 'waitForLoadState',
        code: `await page.waitForLoadState('networkidle');`,
        useCase: 'After navigation or page load'
      },
      {
        name: 'waitForSelector',
        code: `await page.waitForSelector('${action}', { state: 'visible' });`,
        useCase: 'Before interacting with element'
      },
      {
        name: 'waitForResponse',
        code: `await page.waitForResponse(resp => resp.url().includes('/api/'));`,
        useCase: 'After form submission or API call'
      },
      {
        name: 'waitForFunction',
        code: `await page.waitForFunction(() => !document.querySelector('.loading'));`,
        useCase: 'For custom conditions'
      }
    ];

    return strategies;
  }
}
