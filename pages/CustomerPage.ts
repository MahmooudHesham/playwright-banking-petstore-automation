import { Locator, Page } from "@playwright/test";

export class CustomerPage {
  private readonly page: Page;
  private readonly userSelect: Locator;
  private readonly loginButton: Locator;
  private readonly accountNumberValue: Locator;
  private readonly depositTab: Locator;
  private readonly amountInput: Locator;
  private readonly submitButton: Locator;
  private readonly depositMessage: Locator;
  private readonly transactionsTab: Locator;
  private readonly startDateInput: Locator;
  private readonly endDateInput: Locator;
  private readonly transactionRows: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userSelect = page.locator("#userSelect");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.accountNumberValue = page.locator("div.center strong").first();
    this.depositTab = page.locator("button.tab", { hasText: "Deposit" });
    this.amountInput = page.getByPlaceholder("amount");
    this.submitButton = page.locator('button[type="submit"]');
    this.depositMessage = page.getByText("Deposit Successful");
    this.transactionsTab = page.getByRole("button", { name: "Transactions" });
    this.startDateInput = page.locator("#start");
    this.endDateInput = page.locator("#end");
    this.transactionRows = page.locator("tbody tr");
  }

  async selectCustomerAndLogin(username: string) {
    await this.userSelect.selectOption({ label: username });
    await this.loginButton.click();
  }

  async getDisplayedAccountNumber() {
    const text = await this.accountNumberValue.innerText();
    return text.trim();
  }

  async deposit(amount: string) {
    await this.depositTab.click();
    await this.amountInput.fill(amount);
    await this.submitButton.click();
    await this.depositMessage.waitFor({ state: "visible" });
    await this.page.waitForTimeout(1000);
    return this.depositMessage;
  }

  async openTransactions() {
    await this.transactionsTab.click();
  }

  async filterTransactionsByDate(startDate: string, endDate: string) {
    await this.startDateInput.fill(startDate);
    await this.endDateInput.fill(endDate);
  }

  getTransactionRows(): Locator {
    return this.transactionRows;
  }
}
