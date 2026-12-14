
import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/loginPage";

test.describe("Login Module", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.open();
  });

  test("TC_LOGIN_001 - Verify login page is displayed", async ({ page }) => {
    await expect(loginPage.loginHeading).toBeVisible();
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test("TC_LOGIN_002 - Verify login with invalid credentials", async () => {
    await loginPage.login(
      "invaliduser123@example.com",
      "WrongPassword123"
    );

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("TC_LOGIN_003 - Verify empty login form validation", async () => {
    await loginPage.loginButton.click();

    await expect(loginPage.loginHeading).toBeVisible();

    // Verify browser's required email validation
    const emailValidity = await loginPage.emailInput.evaluate(
      (element: HTMLInputElement) => element.validity.valueMissing
    );

    expect(emailValidity).toBe(true);
  });

  test("TC_LOGIN_004 - Verify signup form is displayed", async () => {
    await expect(loginPage.signupHeading).toBeVisible();
    await expect(loginPage.signupName).toBeVisible();
    await expect(loginPage.signupEmail).toBeVisible();
    await expect(loginPage.signupButton).toBeVisible();
  });
});
