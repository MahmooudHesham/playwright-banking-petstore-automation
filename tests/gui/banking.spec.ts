import { test, expect } from "../../fixtures/testFixtures";
import customers from "../../test-data/customers.json";

test.describe("Banking Automation Tests", () => {
  for (const customer of customers) {
    test(`TC1 - Create new customer: ${customer.firstName} ${customer.lastName}`, async ({
      loginPage,
      managerPage,
    }) => {
      await loginPage.goto();
      await loginPage.loginAsManager();
      const alertMessage = await managerPage.addCustomer(
        customer.firstName,
        customer.lastName,
        customer.postCode,
      );
      expect(alertMessage).toContain("Customer added successfully");
    });
  }

  test("TC2 - Open a new account", async ({
    loginPage,
    managerPage,
    customerPage,
  }) => {
    const customer = customers[2];
    const fullName = `${customer.firstName} ${customer.lastName}`;
    await loginPage.goto();
    await loginPage.loginAsManager();
    await managerPage.addCustomer(
      customer.firstName,
      customer.lastName,
      customer.postCode,
    );
    const accountAlert = await managerPage.openAccount(fullName, "Dollar");
    expect(accountAlert).toContain("Account created successfully");

    const accountNumber = accountAlert.split(":")[1].trim();

    await loginPage.goHome();
    await loginPage.loginAsCustomer();
    await customerPage.selectCustomerAndLogin("Mahmoud Hesham");
    const displayedAccount = await customerPage.getDisplayedAccountNumber();
    expect(displayedAccount).toEqual(accountNumber);
  });
});
