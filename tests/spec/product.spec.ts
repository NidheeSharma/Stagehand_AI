
import { test, expect } from "@playwright/test";
import { ProductPage } from "../../pages/productPage";

test.describe("Product Module", () => {
  let productPage: ProductPage;

  test.beforeEach(async ({ page }) => {
    productPage = new ProductPage(page);
    await productPage.open();
  });

  test("TC_PRODUCT_001 - Verify Products page is displayed", async () => {
    await expect(productPage.productsHeading).toBeVisible();
    await expect(productPage.productList.first()).toBeVisible();
  });

  test("TC_PRODUCT_002 - Verify products are displayed", async () => {
    const count = await productPage.getProductCount();

    expect(count).toBeGreaterThan(0);
  });

  test("TC_PRODUCT_003 - Verify product search functionality", async ({ page }) => {
    await productPage.searchProduct("Blue Top");

    await expect(
      productPage.searchedProductsHeading
    ).toBeVisible();

    await expect(
      productPage.productList.filter({ hasText: "Blue Top" }).first()
    ).toBeVisible();
  });

  test("TC_PRODUCT_004 - Verify product details", async () => {
    await productPage.openProductByName("Blue Top");

    await expect(productPage.productName).toHaveText("Blue Top");
    await expect(productPage.productPrice).toBeVisible();
    await expect(productPage.productCategory).toContainText("Category:");
    await expect(productPage.productAvailability).toContainText("Availability:");
    await expect(productPage.productBrand).toContainText("Brand:");
  });

  test("TC_PRODUCT_005 - Verify product search with unmatched keyword", async () => {
    await productPage.searchProduct("XYZ_Invalid_Product_123");

    await expect(
      productPage.searchedProductsHeading
    ).toBeVisible();

    await expect(productPage.productList).toHaveCount(0);
  });
});
