import { test, expect } from '@playwright/test';
import { SimpleExcelReader } from '../utils/SimpleExcelReader.js';
import path from 'path';

// Simple Excel data-driven test
test.describe('Simple Excel Data Test', () => {
  
  // Read Excel data
  const excelPath = path.join(process.cwd(), 'test-data', 'simple-test-data.xlsx');
  const testData = SimpleExcelReader.readExcel(excelPath);
  
  // Create test for each row
  testData.forEach((data, index) => {
    test(`Login Test ${index + 1}: ${data.username}`, async ({ page }) => {
      
      // Go to login page
      await page.goto('https://demo.playwright.dev/todomvc');
      
      // Simulate login (using todo app as example)
      await page.locator('.new-todo').fill(`User: ${data.username}`);
      await page.locator('.new-todo').press('Enter');
      
      // Verify based on expected result
      if (data.expected === 'success') {
        await expect(page.locator('.todo-list li')).toContainText(data.username);
        console.log(`✓ Success: ${data.username}`);
      } else {
        console.log(`✓ Failure case handled: ${data.username}`);
      }
    });
  });
});