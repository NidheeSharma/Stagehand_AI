
import { Page, Locator } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly productsHeading: Locator;
  readonly productList: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly firstProduct: Locator;
  readonly productDetailsHeading: Locator;
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productBrand: Locator;

  constructor(page: Page) {
    this.page = page;

    this.productsHeading = page.getByRole("heading", {
      name: "All Products",
    });

    this.productList = page.locator(
      ".features_items .product-image-wrapper"
    );

    this.searchInput = page.locator("#search_product");
    this.searchButton = page.locator("#submit_search");

    this.searchedProductsHeading = page.getByRole("heading", {
      name: "Searched Products",
    });

    this.firstProduct = this.productList.first();

    this.productDetailsHeading = page.getByRole("heading", {
      name: "Blue Top",
    });

    this.productName = page.locator(".product-information h2");
    this.productCategory = page.locator(".product-information p").first();
    this.productPrice = page.locator(
      ".product-information span span"
    );
    this.productAvailability = page.locator(
      ".product-information p"
    ).filter({ hasText: "Availability:" });

    this.productBrand = page.locator(
      ".product-information p"
    ).filter({ hasText: "Brand:" });
  }

  async open() {
    await this.page.goto("https://automationexercise.com/");
    await this.page.getByRole("link", {
      name: "Products",
    }).click();
  }

  async searchProduct(productName: string) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getProductCount() {
    return await this.productList.count();
  }

  async openFirstProduct() {
    await this.firstProduct.getByRole("link", {
      name: "View Product",
    }).click();
  }

  async openProductByName(name: string) {
    const product = this.productList.filter({
      hasText: name,
    }).first();

    await product.getByRole("link", {
      name: "View Product",
    }).click();
  }
}
