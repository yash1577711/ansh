"""
API views for orders and payment
"""
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.utils import timezone
import razorpay
import uuid

from orders.models import Order, OrderItem, TrackingHistory
from orders.serializers import (
    OrderSerializer, OrderCreateSerializer,
    RazorpayPaymentSerializer, OrderUpdateStatusSerializer
)
from products.models import Product
from django.conf import settings


class OrderViewSet(viewsets.ModelViewSet):
    """Order management"""
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        if self.request.user.profile.is_admin:
            return Order.objects.all()
        return Order.objects.filter(user=self.request.user)
    
    @action(detail=False, methods=['post'])
    def create_order(self, request):
        """Create a new order and initialize Razorpay payment"""
        serializer = OrderCreateSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        data = serializer.validated_data
        items_data = data.pop('items')
        
        # Calculate totals
        total_amount = sum(
            float(item['price']) * item['quantity']
            for item in items_data
        ) * 100  # Convert to paise for Razorpay
        
        # Create Razorpay order
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        razorpay_order = client.order.create(
            amount=int(total_amount),
            currency='INR',
            receipt=f'order-{uuid.uuid4().hex[:8]}'
        )
        
        # Create Order object
        order = Order.objects.create(
            user=request.user,
            razorpay_order_id=razorpay_order['id'],
            total_amount=total_amount / 100,
            final_amount=total_amount / 100,
            **{k: v for k, v in data.items() if k != 'items'}
        )
        
        # Create OrderItems
        for item in items_data:
            OrderItem.objects.create(
                order=order,
                product_id=item['product_id'],
                quantity=item['quantity'],
                price=item['price']
            )
        
        # Add tracking history
        TrackingHistory.objects.create(
            order=order,
            status='pending',
            description='Order created successfully'
        )
        
        return Response({
            'order_id': order.id,
            'razorpay_order_id': razorpay_order['id'],
            'amount': total_amount / 100,
            'key': settings.RAZORPAY_KEY_ID
        }, status=status.HTTP_201_CREATED)
    
    @action(detail=False, methods=['post'])
    def verify_payment(self, request):
        """Verify Razorpay payment"""
        serializer = RazorpayPaymentSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        data = serializer.validated_data
        order = get_object_or_404(
            Order,
            razorpay_order_id=data['razorpay_order_id'],
            user=request.user
        )
        
        # Verify signature
        client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))
        try:
            client.utility.verify_payment_signature({
                'razorpay_order_id': data['razorpay_order_id'],
                'razorpay_payment_id': data['razorpay_payment_id'],
                'razorpay_signature': data['razorpay_signature']
            })
        except Exception as e:
            return Response({
                'error': 'Payment verification failed'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Update order
        order.is_paid = True
        order.payment_status = 'confirmed'
        order.status = 'confirmed'
        order.razorpay_payment_id = data['razorpay_payment_id']
        order.razorpay_signature = data['razorpay_signature']
        order.save()
        
        # Add tracking
        TrackingHistory.objects.create(
            order=order,
            status='confirmed',
            description='Payment confirmed'
        )
        
        return Response({
            'message': 'Payment verified successfully',
            'order': OrderSerializer(order).data
        }, status=status.HTTP_200_OK)
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def update_status(self, request, pk=None):
        """Admin: Update order status"""
        order = self.get_object()
        if not request.user.profile.is_admin:
            return Response({
                'error': 'Only admins can update order status'
            }, status=status.HTTP_403_FORBIDDEN)
        
        serializer = OrderUpdateStatusSerializer(order, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            
            # Add tracking
            TrackingHistory.objects.create(
                order=order,
                status=request.data.get('status'),
                description=f"Order status updated to {request.data.get('status')}"
            )
            
            if request.data.get('status') == 'delivered':
                order.delivered_at = timezone.now()
                order.save()
            
            return Response(OrderSerializer(order).data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def my_orders(self, request):
        """Get user's orders"""
        orders = self.get_queryset()
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)
