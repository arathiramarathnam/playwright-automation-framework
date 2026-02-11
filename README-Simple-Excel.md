# Simple Excel Integration with Playwright

## Minimal Code Example

### 1. Excel Reader (SimpleExcelReader.js)
```javascript
import * as XLSX from 'xlsx';

export class SimpleExcelReader {
  static readExcel(filePath) {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet);
  }
}
```

### 2. Excel Test Data Structure
| username | password | expected |
|----------|----------|----------|
| admin@test.com | admin123 | success |
| user@test.com | user123 | success |
| invalid@test.com | wrong | failure |

### 3. Playwright Test (excel-login-test.spec.js)
```javascript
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
      await page.goto('/login');
      await page.fill('#username', row.username);
      await page.fill('#password', row.password);
      await page.click('#login-button');
      
      // Step 4: Assert based on Excel expected result
      if (row.expected === 'success') {
        await expect(page).toHaveURL(/dashboard/);
      } else {
        await expect(page.locator('.error')).toBeVisible();
      }
    });
  });
});
```

## How to Run

### 1. Create Excel File
```bash
node create-excel-data.js
```

### 2. Run Tests
```bash
npx playwright test excel-login-test.spec.js
```

## Key Points

1. **Read Excel**: `SimpleExcelReader.readExcel(filePath)`
2. **Loop Data**: `data.forEach((row, index) => { ... })`
3. **Use Data**: `row.username`, `row.password`, `row.expected`
4. **Dynamic Tests**: One test per Excel row

This is the simplest way to integrate Excel data with Playwright tests!