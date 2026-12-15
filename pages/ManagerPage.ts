import { Locator, Page } from "@playwright/test";

export class ManagerPage {
  private readonly page: Page;
  private readonly addCustomerTab: Locator;
  private readonly openAccountTab: Locator;
  private readonly customersTab: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postCodeInput: Locator;
  private readonly addCustomerSubmitButton: Locator;
  private readonly customerSelect: Locator;
  private readonly currencySelect: Locator;
  private readonly processButton: Locator;
  private readonly searchCustomerInput: Locator;
  private readonly postCodeHeaderLink: Locator;
  private readonly postCodeCells: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addCustomerTab = page.locator("button.tab", {
      hasText: "Add Customer",
    });
    this.openAccountTab = page.getByRole("button", { name: "Open Account" });
    this.customersTab = page.getByRole("button", { name: "Customers" });
    this.firstNameInput = page.getByRole("textbox", { name: "First Name" });
    this.lastNameInput = page.getByRole("textbox", { name: "Last Name" });
    this.postCodeInput = page.getByRole("textbox", { name: "Post Code" });
    this.addCustomerSubmitButton = page.locator('button[type="submit"]');
    this.customerSelect = page.locator("#userSelect");
    this.currencySelect = page.locator("#currency");
    this.processButton = page.getByRole("button", { name: "Process" });
    this.searchCustomerInput = page.getByRole("textbox", {
      name: "Search Customer",
    });
    this.postCodeHeaderLink = page.getByRole("link", { name: "Post Code" });
    this.postCodeCells = page.locator("tbody tr td:nth-child(3)");
  }

  async addCustomer(firstName: string, lastName: string, postCode: string) {
    await this.addCustomerTab.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postCodeInput.fill(postCode);
    return await this.clickAndGetDialogMessage(this.addCustomerSubmitButton);
  }
  async openAccount(customerName: string, currency: string) {
    await this.openAccountTab.click();
    await this.customerSelect.selectOption({ label: customerName });
    await this.currencySelect.selectOption({ label: currency });
    return await this.clickAndGetDialogMessage(this.processButton);
  }

  async openCustomersTab() {
    await this.customersTab.click();
  }

  async searchCustomer(name: string) {
    await this.openCustomersTab();
    await this.searchCustomerInput.fill(name);
  }

  getCustomerRow(firstName: string): Locator {
    return this.page.locator("tbody tr").filter({
      has: this.page.locator("td:nth-child(1)", { hasText: firstName }),
    });
  }

  async sortByPostCode() {
    await this.postCodeHeaderLink.click();
  }

  async getAllPostCodes() {
    return await this.postCodeCells.allInnerTexts();
  }
  async deleteCustomer(firstName: string) {
    await this.getCustomerRow(firstName)
      .getByRole("button", { name: "Delete" })
      .click();
  }

  getAllCustomerRows(): Locator {
    return this.page.locator("tbody tr");
  }

  private async clickAndGetDialogMessage(button: Locator) {
    let message = "";
    this.page.once("dialog", async (dialog) => {
      message = dialog.message();
      await dialog.accept();
    });

    await button.click();
    return message;
  }
}
