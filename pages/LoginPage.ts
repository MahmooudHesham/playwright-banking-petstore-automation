import { Locator, Page } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;
  private readonly managerLoginButton: Locator;
  private readonly customerLoginButton: Locator;
  private readonly homeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.managerLoginButton = page.getByRole("button", {
      name: "Bank Manager Login",
    });
    this.customerLoginButton = page.getByRole("button", {
      name: "Customer Login",
    });
    this.homeButton = page.getByRole("button", { name: "Home" });
  }

  async goto() {
    await this.page.goto("#/login");
  }

  async loginAsManager() {
    await this.managerLoginButton.click();
  }

  async loginAsCustomer() {
    await this.customerLoginButton.click();
  }

  async goHome() {
    await this.homeButton.click();
  }
}
