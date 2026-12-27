# Database design — initial schema

The first schema is represented by Django models in `backend/business/models.py`.

## Main entities

- **BusinessSettings** — single-business profile, currency and language.
- **Category / Product** — product catalogue, selling and cost prices, on-hand quantity and reorder threshold.
- **Supplier / Customer** — contact records and opening balances.
- **Purchase / PurchaseItem** — supplier purchases and item-level cost snapshots.
- **Sale / SaleItem** — sales and item-level selling-price and cost snapshots for COGS.
- **ExpenseCategory / Expense** — operating costs such as rent, electricity, water, waste collection, internet, transport, salaries, licences and maintenance.
- **RecurringExpense** — templates and due dates for repeating costs; each due occurrence should create a dated Expense record.
- **CashAccount / Payment** — cash, bank and mobile-money accounts and settlement records.
- **StockMovement** — auditable inventory ledger for receipts, sales, adjustments, damage and returns.
- **CapitalTransaction** — owner capital introduced and owner drawings.

## Accounting rules

1. All monetary fields use `DecimalField(max_digits=14, decimal_places=2)`; quantities use three decimal places.
2. TZS is the default currency. Currency is configurable at business level.
3. Purchase receipt increases stock; purchase payment reduces cash and settles supplier payable.
4. A sale reduces stock and recognizes revenue; the stored item cost snapshot supports cost-of-goods-sold reporting.
5. Expense amount is recognized once. Payments settle the expense balance and must not create a second expense.
6. Owner drawings are not operating expenses; owner capital is not sales revenue.
7. Stock balance must be reconciled to the stock movement ledger. Inventory-changing workflows will be implemented as atomic service-layer transactions.

## Implementation note

This is the initial schema foundation. The next backend milestone is to add migrations, atomic transaction services, validation, owner authentication, and automated tests before using the API for real financial records.
