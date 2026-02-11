import * as XLSX from 'xlsx';

// Create simple Excel file with test data
const testData = [
  { username: 'admin@test.com', password: 'admin123', expected: 'success' },
  { username: 'user@test.com', password: 'user123', expected: 'success' },
  { username: 'invalid@test.com', password: 'wrong', expected: 'failure' },
  { username: 'test@example.com', password: 'test123', expected: 'success' },
  { username: 'bad@test.com', password: 'badpass', expected: 'failure' }
];

// Create worksheet
const worksheet = XLSX.utils.json_to_sheet(testData);

// Create workbook
const workbook = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(workbook, worksheet, 'LoginData');

// Write Excel file
XLSX.writeFile(workbook, 'test-data/login-test-data.xlsx');

console.log('Excel file created: test-data/login-test-data.xlsx');