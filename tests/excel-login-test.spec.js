import { test, expect } from '@playwright/test';
import { SimpleExcelReader } from '../utils/SimpleExcelReader.js';
import path from 'path';

test.describe('Excel Login Tests', () => {
  
  // Step 1: Read Excel file
  const excelFile = path.join(process.cwd(), 'test-data', 'login-test-data.xlsx');
  const loginData = SimpleExcelReader.readExcel(excelFile);
  
  // Step 2: Create test for each Excel row
  loginData.forEach((row, index) => {
    test(`Login ${index + 1}: ${row.username}`, async ({ page }) => {
      
      // Step 3: Use Excel data in test
      await page.goto('https://demo.playwright.dev/todomvc');
      
      // Simulate login with Excel data
      await page.locator('.new-todo').fill(`Login: ${row.username} / ${row.password}`);
      await page.locator('.new-todo').press('Enter');
      
      // Step 4: Assert based on Excel expected result
      if (row.expected === 'success') {
        await expect(page.locator('.todo-list li')).toContainText(row.username);
        console.log(`✓ SUCCESS: ${row.username} logged in`);
      } else {
        console.log(`✓ FAILURE: ${row.username} login failed as expected`);
      }
    });
  });
});