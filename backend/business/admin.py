from django.contrib import admin
from .models import (
    BusinessSettings, Category, Product, Supplier, Customer, CashAccount,
    Purchase, PurchaseItem, Sale, SaleItem, ExpenseCategory, RecurringExpense,
    Expense, Payment, StockMovement, CapitalTransaction,
)

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("name", "sku", "category", "cost_price", "selling_price", "quantity_on_hand", "is_active")
    list_filter = ("category", "is_active")
    search_fields = ("name", "sku")


class PurchaseItemInline(admin.TabularInline):
    model = PurchaseItem
    extra = 0


@admin.register(Purchase)
class PurchaseAdmin(admin.ModelAdmin):
    list_display = ("reference", "supplier", "purchase_date", "status", "total", "amount_paid")
    list_filter = ("status", "purchase_date")
    search_fields = ("reference", "supplier__name")
    inlines = [PurchaseItemInline]


class SaleItemInline(admin.TabularInline):
    model = SaleItem
    extra = 0


@admin.register(Sale)
class SaleAdmin(admin.ModelAdmin):
    list_display = ("reference", "customer", "sale_date", "status", "total", "amount_paid")
    list_filter = ("status", "sale_date")
    search_fields = ("reference", "customer__name")
    inlines = [SaleItemInline]


@admin.register(Expense)
class ExpenseAdmin(admin.ModelAdmin):
    list_display = ("description", "category", "expense_date", "amount", "amount_paid", "status", "due_date")
    list_filter = ("category", "status", "expense_date")
    search_fields = ("description", "receipt_reference")


for model in (
    BusinessSettings, Category, Supplier, Customer, CashAccount, PurchaseItem,
    SaleItem, ExpenseCategory, RecurringExpense, Payment, StockMovement,
    CapitalTransaction,
):
    admin.site.register(model)
