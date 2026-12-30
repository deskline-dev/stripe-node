"use strict";

/**
 * The live transport. It executes tool calls through the Deskline
 * Stripe SDK in this repository, against the Deskline API, with
 * the caller's own API key. Nothing is stored and nothing is
 * cached here: each call is one real-time SDK call.
 */

const RESOURCE_PROPS = { "accounts": "accounts", "aged-creditors": "agedCreditors", "aged-debtors": "agedDebtors", "attachments": "attachments", "balance-sheet": "balanceSheet", "bank-accounts": "bankAccounts", "bank-feed-accounts": "bankFeedAccounts", "bank-feed-statements": "bankFeedStatements", "bill-credit-notes": "billCreditNotes", "bill-payments": "billPayments", "bills": "bills", "categories": "categories", "companies": "companies", "company-info": "companyInfo", "credit-notes": "creditNotes", "customers": "customers", "departments": "departments", "employees": "employees", "expense-categories": "expenseCategories", "expense-reports": "expenseReports", "expenses": "expenses", "fiscal-periods": "fiscalPeriods", "general-ledger-transactions": "generalLedgerTransactions", "goods-receipts": "goodsReceipts", "invoice-items": "invoiceItems", "invoices": "invoices", "journal-entries": "journalEntries", "journals": "journals", "ledger-accounts": "ledgerAccounts", "locations": "locations", "payment-methods": "paymentMethods", "payments": "payments", "profit-and-loss": "profitAndLoss", "projects": "projects", "purchase-orders": "purchaseOrders", "quotes": "quotes", "refunds": "refunds", "sales-orders": "salesOrders", "sales-receipts": "salesReceipts", "subsidiaries": "subsidiaries", "suppliers": "suppliers", "tax-rates": "taxRates", "time-entries": "timeEntries", "tracking-categories": "trackingCategories", "trial-balance": "trialBalance", "vendors": "vendors", "items": "items", "connections": "connections", "organisations": "organisations", "contacts": "contacts" };

function createSdkTransport(options = {}) {
  const apiKey = options.apiKey ?? process.env["DESKLINE_API_KEY"];
  if (!apiKey) {
    throw new Error(
      "DESKLINE_API_KEY is not set. Set it to your Deskline API key so the MCP server can call the Deskline API.",
    );
  }
  const consumerId =
    options.consumerId ?? process.env["DESKLINE_CONSUMER_ID"];
  // Required lazily: the SDK is a file dependency on the repo root
  // and its dist build is produced by the root build script.
  // eslint-disable-next-line global-require
  const sdk = require("deskline-stripe");
  const Client = sdk.DesklineStripeClient ?? sdk.default;
  const client = new Client({
    apiKey,
    baseUrl: options.baseUrl ?? process.env["DESKLINE_BASE_URL"],
    fetch: options.fetch,
  });

  function bound() {
    if (!consumerId) {
      throw new Error(
        "DESKLINE_CONSUMER_ID is not set. Set it to the end user (consumer) ID the tools should work on.",
      );
    }
    return client.forConsumer(consumerId);
  }

  function resourceFor(args) {
    const prop = RESOURCE_PROPS[args.resource];
    const found = prop ? bound()[prop] : undefined;
    if (!found) {
      throw new Error(`Unknown resource: ${args.resource}`);
    }
    return found;
  }

  return {
    async listRecords(args) {
      const page = await resourceFor(args).list({ limit: args.limit, cursor: args.cursor });
      return { data: page.data ?? [...page], nextCursor: page.nextCursor ?? null };
    },
    getRecord(args) {
      return resourceFor(args).retrieve(args.recordId);
    },
    createRecord(args) {
      return resourceFor(args).create(args.data ?? {});
    },
    updateRecord(args) {
      return resourceFor(args).update(args.recordId, args.data ?? {});
    },
    voidRecord(args) {
      return resourceFor(args).void(args.recordId);
    },
    deleteRecord(args) {
      return resourceFor(args).delete(args.recordId);
    },
    batchRecords(args) {
      return resourceFor(args).batch(args.records ?? [], args.itemOperation ?? "create");
    },
  };
}

module.exports = { createSdkTransport };
