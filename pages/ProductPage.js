import { BasePage } from './BasePage.js';

export class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.productTitle = 'h1.product-title';
    this.productPrice = '.product-price';
    this.addToCartButton = 'button[data-testid="add-to-cart"]';
    this.quantitySelector = 'select[name="quantity"]';
    this.productImage = '.product-image img';
    this.successMessage = '.success-message';
  }

  async getProductTitle() {
    return await this.getText(this.productTitle);
  }

  async getProductPrice() {
    return await this.getText(this.productPrice);
  }

  async selectQuantity(quantity) {
    await this.page.selectOption(this.quantitySelector, quantity.toString());
  }

  async addToCart() {
    await this.click(this.addToCartButton);
  }

  async isSuccessMessageVisible() {
    return await this.isVisible(this.successMessage);
  }
}