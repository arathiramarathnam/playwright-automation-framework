import { test, expect } from '@playwright/test';
import { UIElementsPage } from '../pages/UIElementsPage.js';

test.describe('UI Elements Tests', () => {
  let uiElementsPage;

  test.beforeEach(async ({ page }) => {
    uiElementsPage = new UIElementsPage(page);
    await page.goto('/ui-elements');
  });

  test('handle alert dialog', async ({ page }) => {
    await uiElementsPage.handleAlert('accept');
    await uiElementsPage.clickAlertButton();
    // Alert should be handled automatically
  });

  test('handle confirm dialog', async ({ page }) => {
    let dialogMessage = '';
    page.on('dialog', async dialog => {
      dialogMessage = dialog.message();
      await dialog.accept();
    });
    
    await uiElementsPage.clickConfirmButton();
    expect(dialogMessage).toContain('Are you sure?');
  });

  test('handle prompt dialog', async ({ page }) => {
    let dialogResult = '';
    page.on('dialog', async dialog => {
      await dialog.accept('Test Input');
      dialogResult = 'accepted';
    });
    
    await uiElementsPage.clickPromptButton();
    expect(dialogResult).toBe('accepted');
  });

  test('work with data table', async ({ page }) => {
    const headers = await uiElementsPage.getTableHeaders();
    expect(headers.length).toBeGreaterThan(0);
    
    const tableData = await uiElementsPage.getTableData();
    expect(tableData.length).toBeGreaterThan(0);
    
    const searchResult = await uiElementsPage.searchInTable('John');
    expect(searchResult).toBeGreaterThanOrEqual(0);
  });

  test('handle modal popup', async ({ page }) => {
    await uiElementsPage.openModal();
    
    const isModalVisible = await uiElementsPage.isModalVisible();
    expect(isModalVisible).toBeTruthy();
    
    await uiElementsPage.closeModal();
    
    const isModalClosed = await uiElementsPage.isModalVisible();
    expect(isModalClosed).toBeFalsy();
  });

  test('select radio buttons', async ({ page }) => {
    await uiElementsPage.selectRadioButton('male');
    
    const selectedValue = await uiElementsPage.getSelectedRadioValue();
    expect(selectedValue).toBe('male');
    
    await uiElementsPage.selectRadioButton('female');
    
    const newSelectedValue = await uiElementsPage.getSelectedRadioValue();
    expect(newSelectedValue).toBe('female');
  });

  test('work with dropdowns', async ({ page }) => {
    await uiElementsPage.selectDropdownByValue('#country', 'usa');
    
    const selectedOptions = await uiElementsPage.getSelectedOptions('#country');
    expect(selectedOptions).toContain('United States');
    
    // Multi-select
    await uiElementsPage.selectMultipleOptions('#skills', ['javascript', 'python']);
    
    const multiSelected = await uiElementsPage.getSelectedOptions('#skills');
    expect(multiSelected.length).toBe(2);
  });

  test('handle checkboxes', async ({ page }) => {
    await uiElementsPage.checkCheckbox('#agree');
    
    const isChecked = await uiElementsPage.isCheckboxChecked('#agree');
    expect(isChecked).toBeTruthy();
    
    await uiElementsPage.uncheckCheckbox('#agree');
    
    const isUnchecked = await uiElementsPage.isCheckboxChecked('#agree');
    expect(isUnchecked).toBeFalsy();
  });

  test('work with iframes', async ({ page }) => {
    const frameContent = await uiElementsPage.getIframeContent('#content-frame');
    expect(frameContent).toBeTruthy();
    
    await uiElementsPage.clickInsideIframe('#content-frame', '#iframe-button');
    // Verify action inside iframe
  });
});