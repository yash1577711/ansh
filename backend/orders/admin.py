from django.contrib import admin
from orders.models import Order, OrderItem, TrackingHistory

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    readonly_fields = ['product', 'quantity', 'price']
    extra = 0

class TrackingHistoryInline(admin.TabularInline):
    model = TrackingHistory
    readonly_fields = ['status', 'description', 'timestamp']
    extra = 0

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ['id', 'user', 'status', 'payment_status', 'final_amount', 'created_at']
    list_filter = ['status', 'payment_status', 'is_paid', 'created_at']
    search_fields = ['user__username', 'shipping_email', 'razorpay_order_id']
    readonly_fields = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature', 'created_at', 'updated_at']
    inlines = [OrderItemInline, TrackingHistoryInline]
    
    fieldsets = (
        ('Order Info', {'fields': ('user', 'status', 'payment_status', 'is_paid')}),
        ('Payment', {'fields': ('razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature')}),
        ('Shipping', {'fields': ('shipping_name', 'shipping_email', 'shipping_phone', 'shipping_address', 'shipping_city', 'shipping_state', 'shipping_pin')}),
        ('Amounts', {'fields': ('total_amount', 'discount_amount', 'tax_amount', 'shipping_amount', 'final_amount')}),
        ('Timestamps', {'fields': ('created_at', 'updated_at', 'delivered_at'), 'classes': ('collapse',)}),
        ('Notes', {'fields': ('notes',)}),
    )

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display = ['order', 'product', 'quantity', 'price']
    list_filter = ['order__created_at']
    search_fields = ['order__id', 'product__name']
    readonly_fields = ['order', 'product']

@admin.register(TrackingHistory)
class TrackingHistoryAdmin(admin.ModelAdmin):
    list_display = ['order', 'status', 'timestamp']
    list_filter = ['status', 'timestamp']
    search_fields = ['order__id']
    readonly_fields = ['timestamp']
