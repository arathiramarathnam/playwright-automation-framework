import { BasePage } from './BasePage.js';

export class UIElementsPage extends BasePage {
  constructor(page) {
    super(page);
    // Alerts
    this.alertButton = '#alert-button';
    this.confirmButton = '#confirm-button';
    this.promptButton = '#prompt-button';
    
    // Tables
    this.dataTable = '#data-table';
    this.tableRows = '#data-table tbody tr';
    this.tableHeaders = '#data-table thead th';
    
    // Popups/Modals
    this.openModalButton = '#open-modal';
    this.modal = '.modal';
    this.modalCloseButton = '.modal .close';
    
    // Radio buttons
    this.radioGroup = 'input[name="gender"]';
    this.maleRadio = '#male';
    this.femaleRadio = '#female';
    
    // Dropdowns/Select
    this.countrySelect = '#country';
    this.multiSelect = '#skills';
    
    // Checkboxes
    this.agreeCheckbox = '#agree';
    this.newsletterCheckbox = '#newsletter';
    
    // Iframes
    this.iframe = '#content-frame';
  }

  // Alert handling methods
  async handleAlert(action = 'accept', text = '') {
    this.page.on('dialog', async dialog => {
      console.log(`Dialog type: ${dialog.type()}, Message: ${dialog.message()}`);
      if (action === 'accept') {
        await dialog.accept(text);
      } else {
        await dialog.dismiss();
      }
    });
  }
 
  async clickAlertButton() {
    await this.click(this.alertButton);
  }

  async clickConfirmButton() {
    await this.click(this.confirmButton);
  }

  async clickPromptButton() {
    await this.click(this.promptButton);
  }

  // Table methods
  async getTableData() {
    const rows = await this.page.locator(this.tableRows).all(); //rows =1 and 3 cells with data example: // 252283, arathu, SA
    const data = []; // table data in an array format = data [] = [['252283', 'arathi', 'SA'], []] 
    
    for (const row of rows) { 
      const cells = await row.locator('td').allTextContents();    
      data.push(cells);
    }
    return data; 
  }

  async getTableHeaders() { // employee id; 
    return await this.page.locator(this.tableHeaders).allTextContents();
  }

  async searchInTable(searchText) {
    const rows = await this.page.locator(this.tableRows).all();
    for (let i = 0; i < rows.length; i++) {
      const rowText = await rows[i].textContent();
      if (rowText.includes(searchText)) {
        return i;
      }
    }
    return -1;
  }

  async sortTable(columnIndex) {
    await this.page.locator(`${this.tableHeaders}:nth-child(${columnIndex + 1})`).click();
  }

  // Modal/Popup methods
  async openModal() {
    await this.click(this.openModalButton);
    await this.waitForElement(this.modal);
  }

  async closeModal() {
    await this.click(this.modalCloseButton);
  }

  async isModalVisible() {
    return await this.isVisible(this.modal);
  }

  // Radio button methods
  async selectRadioButton(value) {
    await this.page.check(`input[name="gender"][value="${value}"]`);
  }

  async getSelectedRadioValue() {
    return await this.page.locator(`${this.radioGroup}:checked`).getAttribute('value');
  }

  // Dropdown/Select methods
  async selectDropdownByValue(selector, value) {
    await this.page.selectOption(selector, value);
  }

  async selectDropdownByText(selector, text) {
    await this.page.selectOption(selector, { label: text });
  }

  async selectMultipleOptions(selector, values) {
    await this.page.selectOption(selector, values);
  }

  async getSelectedOptions(selector) {
    return await this.page.locator(`${selector} option:checked`).allTextContents();
  }

  // Checkbox methods
  async checkCheckbox(selector) {
    await this.page.check(selector);
  }

  async uncheckCheckbox(selector) {
    await this.page.uncheck(selector);
  }

  async isCheckboxChecked(selector) {
    return await this.page.isChecked(selector);
  }

  // Iframe methods
  async switchToIframe(selector) {
    return this.page.frameLocator(selector);
  }

  async getIframeContent(selector) {
    const frame = this.page.frameLocator(selector);
    return await frame.locator('body').textContent();
  }

  async clickInsideIframe(selector, elementSelector) {
    const frame = this.page.frameLocator(selector);
    await frame.locator(elementSelector).click();
  }
}