# Business Management System

A single-business, owner-operated business management application for Tanzania.

## Scope
- Sales, purchases, products and stock movements
- Operating expenses (rent, electricity, water, waste collection, internet, transport, etc.)
- Customers, suppliers, receivables and payables
- Cash, bank and mobile-money accounts
- Owner capital and drawings
- Profit and loss, cash flow, stock valuation and period reports

## Technology
- Backend: Django + Django REST Framework
- Database: PostgreSQL
- Frontend: React + TypeScript + Vite
- Currency: TZS (stored as decimal amounts; never use floating-point for money)

## Project structure
```
backend/    Django API and business rules
frontend/   React application
docs/       Architecture and database design
```

## Development status
Initial project setup. Database models and API foundation are being implemented in stages.

## Local development
Backend setup instructions will be added with the Django scaffold. Frontend setup instructions will be added with the Vite application.

## Accounting principles
- Purchases increase inventory; they are not immediately treated as operating expenses.
- Cost of goods sold is recognized when stock is sold.
- Supplier payments settle payables and do not create a second purchase expense.
- Owner drawings are equity movements, not business operating expenses.
- Expense records support paid, partially paid and unpaid states.
- Recurring expenses generate dated expense records; they do not silently alter cash balances.
