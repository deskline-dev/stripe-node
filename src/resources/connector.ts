/**
 * Stripe through Deskline. One property per resource the Deskline
 * coverage data lists for this connector, each speaking unified
 * dispatch. Bind to an end user with the client's `forConsumer`.
 */
import type { DispatchTransport } from "./dispatch";
import { AccountsResource } from "./accounts";
import { AgedCreditorsResource } from "./aged-creditors";
import { AgedDebtorsResource } from "./aged-debtors";
import { AttachmentsResource } from "./attachments";
import { BalanceSheetResource } from "./balance-sheet";
import { BankAccountsResource } from "./bank-accounts";
import { BankFeedAccountsResource } from "./bank-feed-accounts";
import { BankFeedStatementsResource } from "./bank-feed-statements";
import { BillCreditNotesResource } from "./bill-credit-notes";
import { BillPaymentsResource } from "./bill-payments";
import { BillsResource } from "./bills";
import { CategoriesResource } from "./categories";
import { CompaniesResource } from "./companies";
import { CompanyInfoResource } from "./company-info";
import { CreditNotesResource } from "./credit-notes";
import { CustomersResource } from "./customers";
import { DepartmentsResource } from "./departments";
import { EmployeesResource } from "./employees";
import { ExpenseCategoriesResource } from "./expense-categories";
import { ExpenseReportsResource } from "./expense-reports";
import { ExpensesResource } from "./expenses";
import { FiscalPeriodsResource } from "./fiscal-periods";
import { GeneralLedgerTransactionsResource } from "./general-ledger-transactions";
import { GoodsReceiptsResource } from "./goods-receipts";
import { InvoiceItemsResource } from "./invoice-items";
import { InvoicesResource } from "./invoices";
import { JournalEntriesResource } from "./journal-entries";
import { JournalsResource } from "./journals";
import { LedgerAccountsResource } from "./ledger-accounts";
import { LocationsResource } from "./locations";
import { PaymentMethodsResource } from "./payment-methods";
import { PaymentsResource } from "./payments";
import { ProfitAndLossResource } from "./profit-and-loss";
import { ProjectsResource } from "./projects";
import { PurchaseOrdersResource } from "./purchase-orders";
import { QuotesResource } from "./quotes";
import { RefundsResource } from "./refunds";
import { SalesOrdersResource } from "./sales-orders";
import { SalesReceiptsResource } from "./sales-receipts";
import { SubsidiariesResource } from "./subsidiaries";
import { SuppliersResource } from "./suppliers";
import { TaxRatesResource } from "./tax-rates";
import { TimeEntriesResource } from "./time-entries";
import { TrackingCategoriesResource } from "./tracking-categories";
import { TrialBalanceResource } from "./trial-balance";
import { VendorsResource } from "./vendors";
import { ItemsResource } from "./items";
import { ConnectionsResource } from "./connections";
import { OrganisationsResource } from "./organisations";
import { ContactsResource } from "./contacts";

export class StripeConnector {
  readonly accounts: AccountsResource;
  readonly agedCreditors: AgedCreditorsResource;
  readonly agedDebtors: AgedDebtorsResource;
  readonly attachments: AttachmentsResource;
  readonly balanceSheet: BalanceSheetResource;
  readonly bankAccounts: BankAccountsResource;
  readonly bankFeedAccounts: BankFeedAccountsResource;
  readonly bankFeedStatements: BankFeedStatementsResource;
  readonly billCreditNotes: BillCreditNotesResource;
  readonly billPayments: BillPaymentsResource;
  readonly bills: BillsResource;
  readonly categories: CategoriesResource;
  readonly companies: CompaniesResource;
  readonly companyInfo: CompanyInfoResource;
  readonly creditNotes: CreditNotesResource;
  readonly customers: CustomersResource;
  readonly departments: DepartmentsResource;
  readonly employees: EmployeesResource;
  readonly expenseCategories: ExpenseCategoriesResource;
  readonly expenseReports: ExpenseReportsResource;
  readonly expenses: ExpensesResource;
  readonly fiscalPeriods: FiscalPeriodsResource;
  readonly generalLedgerTransactions: GeneralLedgerTransactionsResource;
  readonly goodsReceipts: GoodsReceiptsResource;
  readonly invoiceItems: InvoiceItemsResource;
  readonly invoices: InvoicesResource;
  readonly journalEntries: JournalEntriesResource;
  readonly journals: JournalsResource;
  readonly ledgerAccounts: LedgerAccountsResource;
  readonly locations: LocationsResource;
  readonly paymentMethods: PaymentMethodsResource;
  readonly payments: PaymentsResource;
  readonly profitAndLoss: ProfitAndLossResource;
  readonly projects: ProjectsResource;
  readonly purchaseOrders: PurchaseOrdersResource;
  readonly quotes: QuotesResource;
  readonly refunds: RefundsResource;
  readonly salesOrders: SalesOrdersResource;
  readonly salesReceipts: SalesReceiptsResource;
  readonly subsidiaries: SubsidiariesResource;
  readonly suppliers: SuppliersResource;
  readonly taxRates: TaxRatesResource;
  readonly timeEntries: TimeEntriesResource;
  readonly trackingCategories: TrackingCategoriesResource;
  readonly trialBalance: TrialBalanceResource;
  readonly vendors: VendorsResource;
  readonly items: ItemsResource;
  readonly connections: ConnectionsResource;
  readonly organisations: OrganisationsResource;
  readonly contacts: ContactsResource;

  constructor(transport: DispatchTransport, consumerId?: string) {
    this.accounts = new AccountsResource(transport, consumerId);
    this.agedCreditors = new AgedCreditorsResource(transport, consumerId);
    this.agedDebtors = new AgedDebtorsResource(transport, consumerId);
    this.attachments = new AttachmentsResource(transport, consumerId);
    this.balanceSheet = new BalanceSheetResource(transport, consumerId);
    this.bankAccounts = new BankAccountsResource(transport, consumerId);
    this.bankFeedAccounts = new BankFeedAccountsResource(transport, consumerId);
    this.bankFeedStatements = new BankFeedStatementsResource(transport, consumerId);
    this.billCreditNotes = new BillCreditNotesResource(transport, consumerId);
    this.billPayments = new BillPaymentsResource(transport, consumerId);
    this.bills = new BillsResource(transport, consumerId);
    this.categories = new CategoriesResource(transport, consumerId);
    this.companies = new CompaniesResource(transport, consumerId);
    this.companyInfo = new CompanyInfoResource(transport, consumerId);
    this.creditNotes = new CreditNotesResource(transport, consumerId);
    this.customers = new CustomersResource(transport, consumerId);
    this.departments = new DepartmentsResource(transport, consumerId);
    this.employees = new EmployeesResource(transport, consumerId);
    this.expenseCategories = new ExpenseCategoriesResource(transport, consumerId);
    this.expenseReports = new ExpenseReportsResource(transport, consumerId);
    this.expenses = new ExpensesResource(transport, consumerId);
    this.fiscalPeriods = new FiscalPeriodsResource(transport, consumerId);
    this.generalLedgerTransactions = new GeneralLedgerTransactionsResource(transport, consumerId);
    this.goodsReceipts = new GoodsReceiptsResource(transport, consumerId);
    this.invoiceItems = new InvoiceItemsResource(transport, consumerId);
    this.invoices = new InvoicesResource(transport, consumerId);
    this.journalEntries = new JournalEntriesResource(transport, consumerId);
    this.journals = new JournalsResource(transport, consumerId);
    this.ledgerAccounts = new LedgerAccountsResource(transport, consumerId);
    this.locations = new LocationsResource(transport, consumerId);
    this.paymentMethods = new PaymentMethodsResource(transport, consumerId);
    this.payments = new PaymentsResource(transport, consumerId);
    this.profitAndLoss = new ProfitAndLossResource(transport, consumerId);
    this.projects = new ProjectsResource(transport, consumerId);
    this.purchaseOrders = new PurchaseOrdersResource(transport, consumerId);
    this.quotes = new QuotesResource(transport, consumerId);
    this.refunds = new RefundsResource(transport, consumerId);
    this.salesOrders = new SalesOrdersResource(transport, consumerId);
    this.salesReceipts = new SalesReceiptsResource(transport, consumerId);
    this.subsidiaries = new SubsidiariesResource(transport, consumerId);
    this.suppliers = new SuppliersResource(transport, consumerId);
    this.taxRates = new TaxRatesResource(transport, consumerId);
    this.timeEntries = new TimeEntriesResource(transport, consumerId);
    this.trackingCategories = new TrackingCategoriesResource(transport, consumerId);
    this.trialBalance = new TrialBalanceResource(transport, consumerId);
    this.vendors = new VendorsResource(transport, consumerId);
    this.items = new ItemsResource(transport, consumerId);
    this.connections = new ConnectionsResource(transport, consumerId);
    this.organisations = new OrganisationsResource(transport, consumerId);
    this.contacts = new ContactsResource(transport, consumerId);
  }
}

/** Resources and operations for Stripe, from Deskline coverage. */
export const RESOURCES = [
  {
    "resource": "accounts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "aged-creditors",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "aged-debtors",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "attachments",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "balance-sheet",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bank-accounts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bank-feed-accounts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bank-feed-statements",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bill-credit-notes",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bill-payments",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "bills",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "categories",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "companies",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "company-info",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "credit-notes",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "customers",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "departments",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "employees",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "expense-categories",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "expense-reports",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "expenses",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "fiscal-periods",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "general-ledger-transactions",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "goods-receipts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "invoice-items",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "invoices",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "journal-entries",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "journals",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "ledger-accounts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "locations",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "payment-methods",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "payments",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "profit-and-loss",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "projects",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "purchase-orders",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "quotes",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "refunds",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "sales-orders",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "sales-receipts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "subsidiaries",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "suppliers",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "tax-rates",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "time-entries",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "tracking-categories",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "trial-balance",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "vendors",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "items",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "connections",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "organisations",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  },
  {
    "resource": "contacts",
    "operations": [
      "list",
      "get",
      "create",
      "update",
      "void",
      "delete",
      "batch"
    ]
  }
] as const;
