from rest_framework import serializers
from orders.models import Order, OrderItem, TrackingHistory
from products.serializers import ProductSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    product = ProductSerializer(read_only=True)
    product_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_id', 'quantity', 'price', 'discount_price', 'total_price']


class TrackingHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = TrackingHistory
        fields = ['status', 'description', 'timestamp']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    tracking = TrackingHistorySerializer(many=True, read_only=True)
    
    class Meta:
        model = Order
        fields = [
            'id', 'razorpay_order_id', 'status', 'payment_status', 'is_paid',
            'shipping_name', 'shipping_email', 'shipping_phone', 'shipping_address',
            'shipping_city', 'shipping_state', 'shipping_pin',
            'total_amount', 'discount_amount', 'tax_amount', 'shipping_amount',
            'final_amount', 'notes', 'items', 'tracking', 'created_at', 'delivered_at'
        ]
        read_only_fields = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature', 'created_at']


class OrderCreateSerializer(serializers.Serializer):
    items = OrderItemSerializer(many=True)  # [{product_id, quantity, price}, ...]
    shipping_name = serializers.CharField()
    shipping_email = serializers.EmailField()
    shipping_phone = serializers.CharField()
    shipping_address = serializers.CharField()
    shipping_city = serializers.CharField()
    shipping_state = serializers.CharField()
    shipping_pin = serializers.CharField()
    notes = serializers.CharField(required=False, allow_blank=True)


class RazorpayPaymentSerializer(serializers.Serializer):
    razorpay_order_id = serializers.CharField()
    razorpay_payment_id = serializers.CharField()
    razorpay_signature = serializers.CharField()


class OrderUpdateStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status', 'notes']
