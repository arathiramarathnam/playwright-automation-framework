# UI Elements Automation Guide

## Supported UI Elements

### 1. **Alerts & Dialogs**
```javascript
// Handle different types of alerts
await uiElementsPage.handleAlert('accept');
await uiElementsPage.handleAlert('dismiss');
await uiElementsPage.handleAlert('accept', 'input text');
```

### 2. **Tables**
```javascript
// Get table data
const tableData = await uiElementsPage.getTableData();
const headers = await uiElementsPage.getTableHeaders();

// Search in table
const rowIndex = await uiElementsPage.searchInTable('search text');

// Sort table
await uiElementsPage.sortTable(columnIndex);
```

### 3. **Modals/Popups**
```javascript
// Open and close modals
await uiElementsPage.openModal();
const isVisible = await uiElementsPage.isModalVisible();
await uiElementsPage.closeModal();
```

### 4. **Multiple Windows/Tabs**
```javascript
// Handle new windows
const newTab = await multiWindowPage.openNewTab();
const newWindow = await multiWindowPage.openNewWindow();
const popup = await multiWindowPage.openPopup();

// Switch between windows
await multiWindowPage.switchToWindow(windowIndex);
```

### 5. **Form Elements**

#### Radio Buttons
```javascript
await uiElementsPage.selectRadioButton('value');
const selected = await uiElementsPage.getSelectedRadioValue();
```

#### Dropdowns/Select
```javascript
await uiElementsPage.selectDropdownByValue('#select', 'value');
await uiElementsPage.selectDropdownByText('#select', 'text');
await uiElementsPage.selectMultipleOptions('#multi-select', ['val1', 'val2']);
```

#### Checkboxes
```javascript
await uiElementsPage.checkCheckbox('#checkbox');
await uiElementsPage.uncheckCheckbox('#checkbox');
const isChecked = await uiElementsPage.isCheckboxChecked('#checkbox');
```

### 6. **iFrames**
```javascript
// Work with iframe content
const frameContent = await uiElementsPage.getIframeContent('#iframe');
await uiElementsPage.clickInsideIframe('#iframe', '#button');
```

### 7. **File Upload**
```javascript
// Single file upload
await advancedElementsPage.uploadFile('path/to/file.txt');

// Multiple files upload
await advancedElementsPage.uploadMultipleFiles(['file1.txt', 'file2.txt']);
```

### 8. **Drag & Drop**
```javascript
await advancedElementsPage.dragAndDrop('#source', '#target');
await advancedElementsPage.dragAndDropWithCoordinates('#source', x, y);
```

### 9. **Hover & Tooltips**
```javascript
await advancedElementsPage.hoverOverElement('#element');
const tooltipText = await advancedElementsPage.getTooltipText();
```

### 10. **Date Picker**
```javascript
await advancedElementsPage.selectDate('2024-12-25');
await advancedElementsPage.selectDateFromCalendar('15', '12', '2024');
```

### 11. **Slider**
```javascript
await advancedElementsPage.setSliderValue(75);
await advancedElementsPage.moveSliderBySteps(5);
const value = await advancedElementsPage.getSliderValue();
```

### 12. **Auto-complete**
```javascript
await advancedElementsPage.typeAndSelectSuggestion('Java', 'JavaScript');
const suggestions = await advancedElementsPage.getAllSuggestions('Pla');
```

## Running Tests

```bash
# Run all UI element tests
npm run test:ui-elements

# Run multi-window tests
npm run test:multi-window

# Run advanced element tests
npm run test:advanced

# Run specific test file
npx playwright test tests/ui-elements.spec.js
```

## Element Helper Utilities

```javascript
import { ElementHelper } from '../utils/ElementHelper.js';

// Wait for multiple elements
await ElementHelper.waitForElements(page, ['#elem1', '#elem2']);

// Check element existence
const exists = await ElementHelper.elementExists(page, '#element');

// Get element count
const count = await ElementHelper.getElementCount(page, '.items');

// Fill form with data object
await ElementHelper.fillForm(page, {
  '#name': 'John Doe',
  '#email': 'john@example.com'
});
```