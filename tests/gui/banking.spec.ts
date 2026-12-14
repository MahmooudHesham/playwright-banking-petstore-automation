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
});
