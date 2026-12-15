import { test, expect } from "../../fixtures/testFixtures";
import customers from "../../test-data/customers.json";

test.describe("Bank Manager Flows", () => {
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
    await customerPage.selectCustomerAndLogin(fullName);
    const displayedAccount = await customerPage.getDisplayedAccountNumber();
    expect(displayedAccount).toEqual(accountNumber);
  });

  test("TC3 - Search Customer", async ({
    loginPage,
    managerPage,
    customerWithAccount,
  }) => {
    await loginPage.loginAsManager();
    await managerPage.searchCustomer(customerWithAccount.firstName);

    await expect(managerPage.getAllCustomerRows()).toHaveCount(1);

    const customerRow = managerPage.getCustomerRow(
      customerWithAccount.firstName,
    );

    await expect(customerRow).toBeVisible();
    await expect(customerRow).toContainText(customerWithAccount.lastName);
    await expect(customerRow).toContainText(customerWithAccount.postCode);
    await expect(customerRow).toContainText(customerWithAccount.accountNumber);
  });

  test("TC4 - Sort customers by PostCode", async ({
    loginPage,
    managerPage,
  }) => {
    await loginPage.goto();
    await loginPage.loginAsManager();
    await managerPage.openCustomersTab();

    await managerPage.sortByPostCode();
    const firstClickPostCodes = await managerPage.getAllPostCodes();

    await managerPage.sortByPostCode();
    const secondClickPostCodes = await managerPage.getAllPostCodes();

    const expectedAscending = [...firstClickPostCodes].sort();
    const expectedDescending = [...expectedAscending].reverse();

    expect(firstClickPostCodes).toEqual(expectedDescending);
    expect(secondClickPostCodes).toEqual(expectedAscending);
  });

  test("TC5 - Delete Customer", async ({
    loginPage,
    managerPage,
    customerWithAccount,
  }) => {
    await loginPage.loginAsManager();

    await managerPage.searchCustomer(customerWithAccount.firstName);
    await expect(managerPage.getAllCustomerRows()).toHaveCount(1);

    await managerPage.deleteCustomer(customerWithAccount.firstName);

    await managerPage.searchCustomer(customerWithAccount.firstName);
    await expect(managerPage.getAllCustomerRows()).toHaveCount(0);
  });
});

test.describe("Customer Flows", () => {
  test("TC6 - Create new Transaction", async ({
    loginPage,
    customerPage,
    customerWithAccount,
  }) => {
    await loginPage.loginAsCustomer();
    await customerPage.selectCustomerAndLogin(customerWithAccount.fullName);
    const depositMessage = await customerPage.deposit("500");

    await expect(depositMessage).toBeVisible();
    await customerPage.openTransactions();

    const transactionRows = customerPage.getTransactionRows();
    await expect(transactionRows).toHaveCount(1);
    await expect(transactionRows.first()).toContainText("500");
    await expect(transactionRows.first()).toContainText("Credit");
  });
});
