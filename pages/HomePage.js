import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.searchBox = '#search';
    this.searchButton = 'button[aria-label="Search"]';
    this.productCards = '.product-card';
    this.cartIcon = '.cart-icon';
    this.userProfile = '.user-profile';
  }

  async search(searchTerm) {
    await this.fill(this.searchBox, searchTerm);
    await this.click(this.searchButton);
  }

  async getProductCount() {
    return await this.page.locator(this.productCards).count();
  }

  async clickCart() {
    await this.click(this.cartIcon);
  }

  async isUserLoggedIn() {
    return await this.isVisible(this.userProfile);
  }
}