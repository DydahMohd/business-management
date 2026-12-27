from rest_framework import viewsets
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from . import models, serializers


class BusinessSettingsViewSet(viewsets.ModelViewSet):
    queryset = models.BusinessSettings.objects.all()
    serializer_class = serializers.BusinessSettingsSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = models.Category.objects.all()
    serializer_class = serializers.CategorySerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = models.Product.objects.select_related("category").all()
    serializer_class = serializers.ProductSerializer


class SupplierViewSet(viewsets.ModelViewSet):
    queryset = models.Supplier.objects.all()
    serializer_class = serializers.SupplierSerializer


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = models.Customer.objects.all()
    serializer_class = serializers.CustomerSerializer


class CashAccountViewSet(viewsets.ModelViewSet):
    queryset = models.CashAccount.objects.all()
    serializer_class = serializers.CashAccountSerializer


class PurchaseViewSet(viewsets.ModelViewSet):
    queryset = models.Purchase.objects.select_related("supplier").prefetch_related("items").all()
    serializer_class = serializers.PurchaseSerializer


class SaleViewSet(viewsets.ModelViewSet):
    queryset = models.Sale.objects.select_related("customer").prefetch_related("items").all()
    serializer_class = serializers.SaleSerializer


class ExpenseCategoryViewSet(viewsets.ModelViewSet):
    queryset = models.ExpenseCategory.objects.all()
    serializer_class = serializers.ExpenseCategorySerializer


class RecurringExpenseViewSet(viewsets.ModelViewSet):
    queryset = models.RecurringExpense.objects.select_related("category").all()
    serializer_class = serializers.RecurringExpenseSerializer


class ExpenseViewSet(viewsets.ModelViewSet):
    queryset = models.Expense.objects.select_related("category", "recurring_template").all()
    serializer_class = serializers.ExpenseSerializer


class PaymentViewSet(viewsets.ModelViewSet):
    queryset = models.Payment.objects.select_related("cash_account", "sale", "purchase", "expense").all()
    serializer_class = serializers.PaymentSerializer


class StockMovementViewSet(viewsets.ModelViewSet):
    queryset = models.StockMovement.objects.select_related("product").all()
    serializer_class = serializers.StockMovementSerializer


class CapitalTransactionViewSet(viewsets.ModelViewSet):
    queryset = models.CapitalTransaction.objects.select_related("cash_account").all()
    serializer_class = serializers.CapitalTransactionSerializer


@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    return Response({"status": "ok", "application": "Business Management API"})
