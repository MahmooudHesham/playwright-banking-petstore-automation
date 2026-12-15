import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { ManagerPage } from "../pages/ManagerPage";
import { CustomerPage } from "../pages/CustomerPage";
import customers from "../test-data/customers.json";
import { PetApiClient } from "../utils/PetApiClient";

export type CustomerData = {
  firstName: string;
  lastName: string;
  fullName: string;
  postCode: string;
  accountNumber: string;
};

type MyFixtures = {
  loginPage: LoginPage;
  managerPage: ManagerPage;
  customerPage: CustomerPage;
  customerWithAccount: CustomerData;
  petApi: PetApiClient;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  managerPage: async ({ page }, use) => {
    await use(new ManagerPage(page));
  },

  customerPage: async ({ page }, use) => {
    await use(new CustomerPage(page));
  },

  petApi: async ({ request }, use) => {
    await use(new PetApiClient(request));
  },

  customerWithAccount: async ({ loginPage, managerPage }, use) => {
    const { firstName, lastName, postCode } = customers[2];
    const fullName = `${firstName} ${lastName}`;

    await loginPage.goto();
    await loginPage.loginAsManager();
    await managerPage.addCustomer(firstName, lastName, postCode);

    const accountAlert = await managerPage.openAccount(fullName, "Dollar");
    const accountNumber = accountAlert.split(":")[1].trim();

    await loginPage.goHome();

    await use({
      firstName,
      lastName,
      fullName,
      postCode,
      accountNumber,
    });
  },
});

export { expect } from "@playwright/test";
