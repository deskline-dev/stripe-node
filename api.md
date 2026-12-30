# Stripe API reference

All Stripe calls go through Deskline unified dispatch:

```
POST /v1/platform/dispatch
{ "serviceId": "stripe", "category": "accounting",
  "resource": "<resource>", "operation": "<operation>",
  "consumerId": "<end user id>", "record": { }, "id": "<record id>",
  "limit": 25, "cursor": "<cursor>", "scopes": ["<resource>:read"] }
```

List responses carry `data` plus a `pagination` block with
`nextCursor` and `hasMore`. Errors use the shared Deskline
envelope: `code`, `message`, `fix`, `guideUrl`, and `details`
with a `requestId`.

## Resources

### accounts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `accounts.list(params) and .listAll(params)` |
| get | `accounts.retrieve(id)` |
| create | `accounts.create(record)` |
| update | `accounts.update(id, record)` |
| void | `accounts.void(id)` |
| delete | `accounts.delete(id)` |
| batch | `accounts.batch(records, itemOperation)` |

### aged-creditors

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `agedCreditors.list(params) and .listAll(params)` |
| get | `agedCreditors.retrieve(id)` |
| create | `agedCreditors.create(record)` |
| update | `agedCreditors.update(id, record)` |
| void | `agedCreditors.void(id)` |
| delete | `agedCreditors.delete(id)` |
| batch | `agedCreditors.batch(records, itemOperation)` |

### aged-debtors

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `agedDebtors.list(params) and .listAll(params)` |
| get | `agedDebtors.retrieve(id)` |
| create | `agedDebtors.create(record)` |
| update | `agedDebtors.update(id, record)` |
| void | `agedDebtors.void(id)` |
| delete | `agedDebtors.delete(id)` |
| batch | `agedDebtors.batch(records, itemOperation)` |

### attachments

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `attachments.list(params) and .listAll(params)` |
| get | `attachments.retrieve(id)` |
| create | `attachments.create(record)` |
| update | `attachments.update(id, record)` |
| void | `attachments.void(id)` |
| delete | `attachments.delete(id)` |
| batch | `attachments.batch(records, itemOperation)` |

### balance-sheet

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `balanceSheet.list(params) and .listAll(params)` |
| get | `balanceSheet.retrieve(id)` |
| create | `balanceSheet.create(record)` |
| update | `balanceSheet.update(id, record)` |
| void | `balanceSheet.void(id)` |
| delete | `balanceSheet.delete(id)` |
| batch | `balanceSheet.batch(records, itemOperation)` |

### bank-accounts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `bankAccounts.list(params) and .listAll(params)` |
| get | `bankAccounts.retrieve(id)` |
| create | `bankAccounts.create(record)` |
| update | `bankAccounts.update(id, record)` |
| void | `bankAccounts.void(id)` |
| delete | `bankAccounts.delete(id)` |
| batch | `bankAccounts.batch(records, itemOperation)` |

### bank-feed-accounts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `bankFeedAccounts.list(params) and .listAll(params)` |
| get | `bankFeedAccounts.retrieve(id)` |
| create | `bankFeedAccounts.create(record)` |
| update | `bankFeedAccounts.update(id, record)` |
| void | `bankFeedAccounts.void(id)` |
| delete | `bankFeedAccounts.delete(id)` |
| batch | `bankFeedAccounts.batch(records, itemOperation)` |

### bank-feed-statements

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `bankFeedStatements.list(params) and .listAll(params)` |
| get | `bankFeedStatements.retrieve(id)` |
| create | `bankFeedStatements.create(record)` |
| update | `bankFeedStatements.update(id, record)` |
| void | `bankFeedStatements.void(id)` |
| delete | `bankFeedStatements.delete(id)` |
| batch | `bankFeedStatements.batch(records, itemOperation)` |

### bill-credit-notes

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `billCreditNotes.list(params) and .listAll(params)` |
| get | `billCreditNotes.retrieve(id)` |
| create | `billCreditNotes.create(record)` |
| update | `billCreditNotes.update(id, record)` |
| void | `billCreditNotes.void(id)` |
| delete | `billCreditNotes.delete(id)` |
| batch | `billCreditNotes.batch(records, itemOperation)` |

### bill-payments

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `billPayments.list(params) and .listAll(params)` |
| get | `billPayments.retrieve(id)` |
| create | `billPayments.create(record)` |
| update | `billPayments.update(id, record)` |
| void | `billPayments.void(id)` |
| delete | `billPayments.delete(id)` |
| batch | `billPayments.batch(records, itemOperation)` |

### bills

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `bills.list(params) and .listAll(params)` |
| get | `bills.retrieve(id)` |
| create | `bills.create(record)` |
| update | `bills.update(id, record)` |
| void | `bills.void(id)` |
| delete | `bills.delete(id)` |
| batch | `bills.batch(records, itemOperation)` |

### categories

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `categories.list(params) and .listAll(params)` |
| get | `categories.retrieve(id)` |
| create | `categories.create(record)` |
| update | `categories.update(id, record)` |
| void | `categories.void(id)` |
| delete | `categories.delete(id)` |
| batch | `categories.batch(records, itemOperation)` |

### companies

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `companies.list(params) and .listAll(params)` |
| get | `companies.retrieve(id)` |
| create | `companies.create(record)` |
| update | `companies.update(id, record)` |
| void | `companies.void(id)` |
| delete | `companies.delete(id)` |
| batch | `companies.batch(records, itemOperation)` |

### company-info

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `companyInfo.list(params) and .listAll(params)` |
| get | `companyInfo.retrieve(id)` |
| create | `companyInfo.create(record)` |
| update | `companyInfo.update(id, record)` |
| void | `companyInfo.void(id)` |
| delete | `companyInfo.delete(id)` |
| batch | `companyInfo.batch(records, itemOperation)` |

### credit-notes

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `creditNotes.list(params) and .listAll(params)` |
| get | `creditNotes.retrieve(id)` |
| create | `creditNotes.create(record)` |
| update | `creditNotes.update(id, record)` |
| void | `creditNotes.void(id)` |
| delete | `creditNotes.delete(id)` |
| batch | `creditNotes.batch(records, itemOperation)` |

### customers

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `customers.list(params) and .listAll(params)` |
| get | `customers.retrieve(id)` |
| create | `customers.create(record)` |
| update | `customers.update(id, record)` |
| void | `customers.void(id)` |
| delete | `customers.delete(id)` |
| batch | `customers.batch(records, itemOperation)` |

### departments

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `departments.list(params) and .listAll(params)` |
| get | `departments.retrieve(id)` |
| create | `departments.create(record)` |
| update | `departments.update(id, record)` |
| void | `departments.void(id)` |
| delete | `departments.delete(id)` |
| batch | `departments.batch(records, itemOperation)` |

### employees

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `employees.list(params) and .listAll(params)` |
| get | `employees.retrieve(id)` |
| create | `employees.create(record)` |
| update | `employees.update(id, record)` |
| void | `employees.void(id)` |
| delete | `employees.delete(id)` |
| batch | `employees.batch(records, itemOperation)` |

### expense-categories

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `expenseCategories.list(params) and .listAll(params)` |
| get | `expenseCategories.retrieve(id)` |
| create | `expenseCategories.create(record)` |
| update | `expenseCategories.update(id, record)` |
| void | `expenseCategories.void(id)` |
| delete | `expenseCategories.delete(id)` |
| batch | `expenseCategories.batch(records, itemOperation)` |

### expense-reports

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `expenseReports.list(params) and .listAll(params)` |
| get | `expenseReports.retrieve(id)` |
| create | `expenseReports.create(record)` |
| update | `expenseReports.update(id, record)` |
| void | `expenseReports.void(id)` |
| delete | `expenseReports.delete(id)` |
| batch | `expenseReports.batch(records, itemOperation)` |

### expenses

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `expenses.list(params) and .listAll(params)` |
| get | `expenses.retrieve(id)` |
| create | `expenses.create(record)` |
| update | `expenses.update(id, record)` |
| void | `expenses.void(id)` |
| delete | `expenses.delete(id)` |
| batch | `expenses.batch(records, itemOperation)` |

### fiscal-periods

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `fiscalPeriods.list(params) and .listAll(params)` |
| get | `fiscalPeriods.retrieve(id)` |
| create | `fiscalPeriods.create(record)` |
| update | `fiscalPeriods.update(id, record)` |
| void | `fiscalPeriods.void(id)` |
| delete | `fiscalPeriods.delete(id)` |
| batch | `fiscalPeriods.batch(records, itemOperation)` |

### general-ledger-transactions

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `generalLedgerTransactions.list(params) and .listAll(params)` |
| get | `generalLedgerTransactions.retrieve(id)` |
| create | `generalLedgerTransactions.create(record)` |
| update | `generalLedgerTransactions.update(id, record)` |
| void | `generalLedgerTransactions.void(id)` |
| delete | `generalLedgerTransactions.delete(id)` |
| batch | `generalLedgerTransactions.batch(records, itemOperation)` |

### goods-receipts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `goodsReceipts.list(params) and .listAll(params)` |
| get | `goodsReceipts.retrieve(id)` |
| create | `goodsReceipts.create(record)` |
| update | `goodsReceipts.update(id, record)` |
| void | `goodsReceipts.void(id)` |
| delete | `goodsReceipts.delete(id)` |
| batch | `goodsReceipts.batch(records, itemOperation)` |

### invoice-items

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `invoiceItems.list(params) and .listAll(params)` |
| get | `invoiceItems.retrieve(id)` |
| create | `invoiceItems.create(record)` |
| update | `invoiceItems.update(id, record)` |
| void | `invoiceItems.void(id)` |
| delete | `invoiceItems.delete(id)` |
| batch | `invoiceItems.batch(records, itemOperation)` |

### invoices

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `invoices.list(params) and .listAll(params)` |
| get | `invoices.retrieve(id)` |
| create | `invoices.create(record)` |
| update | `invoices.update(id, record)` |
| void | `invoices.void(id)` |
| delete | `invoices.delete(id)` |
| batch | `invoices.batch(records, itemOperation)` |

### journal-entries

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `journalEntries.list(params) and .listAll(params)` |
| get | `journalEntries.retrieve(id)` |
| create | `journalEntries.create(record)` |
| update | `journalEntries.update(id, record)` |
| void | `journalEntries.void(id)` |
| delete | `journalEntries.delete(id)` |
| batch | `journalEntries.batch(records, itemOperation)` |

### journals

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `journals.list(params) and .listAll(params)` |
| get | `journals.retrieve(id)` |
| create | `journals.create(record)` |
| update | `journals.update(id, record)` |
| void | `journals.void(id)` |
| delete | `journals.delete(id)` |
| batch | `journals.batch(records, itemOperation)` |

### ledger-accounts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `ledgerAccounts.list(params) and .listAll(params)` |
| get | `ledgerAccounts.retrieve(id)` |
| create | `ledgerAccounts.create(record)` |
| update | `ledgerAccounts.update(id, record)` |
| void | `ledgerAccounts.void(id)` |
| delete | `ledgerAccounts.delete(id)` |
| batch | `ledgerAccounts.batch(records, itemOperation)` |

### locations

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `locations.list(params) and .listAll(params)` |
| get | `locations.retrieve(id)` |
| create | `locations.create(record)` |
| update | `locations.update(id, record)` |
| void | `locations.void(id)` |
| delete | `locations.delete(id)` |
| batch | `locations.batch(records, itemOperation)` |

### payment-methods

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `paymentMethods.list(params) and .listAll(params)` |
| get | `paymentMethods.retrieve(id)` |
| create | `paymentMethods.create(record)` |
| update | `paymentMethods.update(id, record)` |
| void | `paymentMethods.void(id)` |
| delete | `paymentMethods.delete(id)` |
| batch | `paymentMethods.batch(records, itemOperation)` |

### payments

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `payments.list(params) and .listAll(params)` |
| get | `payments.retrieve(id)` |
| create | `payments.create(record)` |
| update | `payments.update(id, record)` |
| void | `payments.void(id)` |
| delete | `payments.delete(id)` |
| batch | `payments.batch(records, itemOperation)` |

### profit-and-loss

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `profitAndLoss.list(params) and .listAll(params)` |
| get | `profitAndLoss.retrieve(id)` |
| create | `profitAndLoss.create(record)` |
| update | `profitAndLoss.update(id, record)` |
| void | `profitAndLoss.void(id)` |
| delete | `profitAndLoss.delete(id)` |
| batch | `profitAndLoss.batch(records, itemOperation)` |

### projects

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `projects.list(params) and .listAll(params)` |
| get | `projects.retrieve(id)` |
| create | `projects.create(record)` |
| update | `projects.update(id, record)` |
| void | `projects.void(id)` |
| delete | `projects.delete(id)` |
| batch | `projects.batch(records, itemOperation)` |

### purchase-orders

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `purchaseOrders.list(params) and .listAll(params)` |
| get | `purchaseOrders.retrieve(id)` |
| create | `purchaseOrders.create(record)` |
| update | `purchaseOrders.update(id, record)` |
| void | `purchaseOrders.void(id)` |
| delete | `purchaseOrders.delete(id)` |
| batch | `purchaseOrders.batch(records, itemOperation)` |

### quotes

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `quotes.list(params) and .listAll(params)` |
| get | `quotes.retrieve(id)` |
| create | `quotes.create(record)` |
| update | `quotes.update(id, record)` |
| void | `quotes.void(id)` |
| delete | `quotes.delete(id)` |
| batch | `quotes.batch(records, itemOperation)` |

### refunds

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `refunds.list(params) and .listAll(params)` |
| get | `refunds.retrieve(id)` |
| create | `refunds.create(record)` |
| update | `refunds.update(id, record)` |
| void | `refunds.void(id)` |
| delete | `refunds.delete(id)` |
| batch | `refunds.batch(records, itemOperation)` |

### sales-orders

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `salesOrders.list(params) and .listAll(params)` |
| get | `salesOrders.retrieve(id)` |
| create | `salesOrders.create(record)` |
| update | `salesOrders.update(id, record)` |
| void | `salesOrders.void(id)` |
| delete | `salesOrders.delete(id)` |
| batch | `salesOrders.batch(records, itemOperation)` |

### sales-receipts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `salesReceipts.list(params) and .listAll(params)` |
| get | `salesReceipts.retrieve(id)` |
| create | `salesReceipts.create(record)` |
| update | `salesReceipts.update(id, record)` |
| void | `salesReceipts.void(id)` |
| delete | `salesReceipts.delete(id)` |
| batch | `salesReceipts.batch(records, itemOperation)` |

### subsidiaries

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `subsidiaries.list(params) and .listAll(params)` |
| get | `subsidiaries.retrieve(id)` |
| create | `subsidiaries.create(record)` |
| update | `subsidiaries.update(id, record)` |
| void | `subsidiaries.void(id)` |
| delete | `subsidiaries.delete(id)` |
| batch | `subsidiaries.batch(records, itemOperation)` |

### suppliers

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `suppliers.list(params) and .listAll(params)` |
| get | `suppliers.retrieve(id)` |
| create | `suppliers.create(record)` |
| update | `suppliers.update(id, record)` |
| void | `suppliers.void(id)` |
| delete | `suppliers.delete(id)` |
| batch | `suppliers.batch(records, itemOperation)` |

### tax-rates

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `taxRates.list(params) and .listAll(params)` |
| get | `taxRates.retrieve(id)` |
| create | `taxRates.create(record)` |
| update | `taxRates.update(id, record)` |
| void | `taxRates.void(id)` |
| delete | `taxRates.delete(id)` |
| batch | `taxRates.batch(records, itemOperation)` |

### time-entries

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `timeEntries.list(params) and .listAll(params)` |
| get | `timeEntries.retrieve(id)` |
| create | `timeEntries.create(record)` |
| update | `timeEntries.update(id, record)` |
| void | `timeEntries.void(id)` |
| delete | `timeEntries.delete(id)` |
| batch | `timeEntries.batch(records, itemOperation)` |

### tracking-categories

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `trackingCategories.list(params) and .listAll(params)` |
| get | `trackingCategories.retrieve(id)` |
| create | `trackingCategories.create(record)` |
| update | `trackingCategories.update(id, record)` |
| void | `trackingCategories.void(id)` |
| delete | `trackingCategories.delete(id)` |
| batch | `trackingCategories.batch(records, itemOperation)` |

### trial-balance

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `trialBalance.list(params) and .listAll(params)` |
| get | `trialBalance.retrieve(id)` |
| create | `trialBalance.create(record)` |
| update | `trialBalance.update(id, record)` |
| void | `trialBalance.void(id)` |
| delete | `trialBalance.delete(id)` |
| batch | `trialBalance.batch(records, itemOperation)` |

### vendors

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `vendors.list(params) and .listAll(params)` |
| get | `vendors.retrieve(id)` |
| create | `vendors.create(record)` |
| update | `vendors.update(id, record)` |
| void | `vendors.void(id)` |
| delete | `vendors.delete(id)` |
| batch | `vendors.batch(records, itemOperation)` |

### items

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `items.list(params) and .listAll(params)` |
| get | `items.retrieve(id)` |
| create | `items.create(record)` |
| update | `items.update(id, record)` |
| void | `items.void(id)` |
| delete | `items.delete(id)` |
| batch | `items.batch(records, itemOperation)` |

### connections

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `connections.list(params) and .listAll(params)` |
| get | `connections.retrieve(id)` |
| create | `connections.create(record)` |
| update | `connections.update(id, record)` |
| void | `connections.void(id)` |
| delete | `connections.delete(id)` |
| batch | `connections.batch(records, itemOperation)` |

### organisations

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `organisations.list(params) and .listAll(params)` |
| get | `organisations.retrieve(id)` |
| create | `organisations.create(record)` |
| update | `organisations.update(id, record)` |
| void | `organisations.void(id)` |
| delete | `organisations.delete(id)` |
| batch | `organisations.batch(records, itemOperation)` |

### contacts

Operations: list, get, create, update, void, delete and batch.
Custom fields: lossless.

| Operation | Client method |
| --- | --- |
| list | `contacts.list(params) and .listAll(params)` |
| get | `contacts.retrieve(id)` |
| create | `contacts.create(record)` |
| update | `contacts.update(id, record)` |
| void | `contacts.void(id)` |
| delete | `contacts.delete(id)` |
| batch | `contacts.batch(records, itemOperation)` |

## Platform endpoints this client also uses

| Endpoint | Purpose |
| --- | --- |
| POST /v1/platform/dispatch | Every resource operation above |
| GET /v1/platform/coverage | Live coverage list for all connectors |
| GET /v1/end-users, POST /v1/end-users | End users for hosted connect |
| POST /v1/auth-sessions | Hosted connect sessions |
| GET /v1/webhook-endpoints, POST /v1/webhook-endpoints | Webhook endpoints |
| GET /health | Service health |
