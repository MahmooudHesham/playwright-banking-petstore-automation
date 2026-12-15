# Fedis automation task

End-to-end GUI and API test automation suite built with Playwright and TypeScript. The project covers banking workflows on the GlobalSQA AngularJS Banking application and REST endpoints on Swagger Petstore.

## Project structure

```text
FedisAutomationTask/
├── fixtures/
│   └── testFixtures.ts        # Custom fixtures injecting Page Objects, API client, and account setup
├── pages/
│   ├── CustomerPage.ts        # Customer account, deposit, and transaction history actions
│   ├── LoginPage.ts           # Role selection and navigation actions
│   └── ManagerPage.ts         # Bank manager customer and account management actions
├── test-data/
│   ├── customers.json         # Test data for customer creation and fixture setup
│   └── pets.json              # Base payload and search status for Petstore API tests
├── tests/
│   ├── api/
│   │   └── petstore.spec.ts   # Swagger Petstore API test suite (TC1 - TC3)
│   └── gui/
│       └── banking.spec.ts    # GlobalSQA Banking GUI test suite (TC1 - TC6)
├── utils/
│   └── PetApiClient.ts        # API client wrapper with request/response logging
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

## Prerequisites

- Node.js (v18 or higher)
- npm

## Setup and installation

1. Clone the repository and open the project folder:

```bash
git clone <https://github.com/MahmooudHesham/playwright-banking-petstore-automation>
cd FedisAutomationTask
```

2. Install project dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

## Running the tests

Run the full test suite (GUI and API):

```bash
npx playwright test
```

Run only the GUI tests:

```bash
npx playwright test tests/gui
```

Run only the API tests:

```bash
npx playwright test tests/api
```

Note on IDE usage: Because this suite is built with Playwright and TypeScript, it runs directly from VS Code or any system terminal. As mentioned in the task description, if you open the project in Eclipse, you can execute the same `npx playwright test` commands using Eclipse's built-in terminal.

## Viewing test reports

Playwright generates an HTML report after each test run, including step details and API request/response logs. Open the report with:

```bash
npx playwright show-report
```

## Covered scenarios

### GUI tests (`tests/gui/banking.spec.ts`)

- **TC1 - Create new customer:** Data-driven customer creation using `customers.json` and alert verification.
- **TC2 - Open a new account:** Opens a Dollar account for a customer, captures the generated account number, and verifies it after customer login.
- **TC3 - Search customer:** Filters the customer table by first name and checks the matching row details.
- **TC4 - Sort customers by PostCode:** Sorts the customer list by PostCode in both descending and ascending order.
- **TC5 - Delete customer:** Removes an existing customer record and verifies it no longer appears in the list.
- **TC6 - Deposit transaction:** Deposits an amount into a customer account, checks the confirmation message, and verifies the transaction record in the table.

### API tests (`tests/api/petstore.spec.ts`)

- **TC1 - Create a new pet:** Sends a `POST /pet` request with a unique ID and validates the `200` status code and returned pet fields.
- **TC2 - Get pet by ID:** Creates a pet, fetches it via `GET /pet/{petId}`, logs the extracted name, and validates the response.
- **TC3 - Get pets by status:** Queries `GET /pet/findByStatus?status=available`, validates the status code and returned status values, and logs the extracted pet names.

## Known application issue

In the GlobalSQA Banking application's Transactions page, manually editing the `datetime-local` start and end filter inputs triggers an AngularJS filtering bug that hides valid same-day transactions. To keep TC6 reliable, the test verifies the default current-day transaction table directly after completing a deposit.
