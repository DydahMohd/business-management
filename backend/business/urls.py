from django.urls import include, path
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register("settings", views.BusinessSettingsViewSet)
router.register("categories", views.CategoryViewSet)
router.register("products", views.ProductViewSet)
router.register("suppliers", views.SupplierViewSet)
router.register("customers", views.CustomerViewSet)
router.register("cash-accounts", views.CashAccountViewSet)
router.register("purchases", views.PurchaseViewSet)
router.register("sales", views.SaleViewSet)
router.register("expense-categories", views.ExpenseCategoryViewSet)
router.register("recurring-expenses", views.RecurringExpenseViewSet)
router.register("expenses", views.ExpenseViewSet)
router.register("payments", views.PaymentViewSet)
router.register("stock-movements", views.StockMovementViewSet)
router.register("capital-transactions", views.CapitalTransactionViewSet)

urlpatterns = [
    path("health/", views.health_check, name="health-check"),
    path("", include(router.urls)),
]
