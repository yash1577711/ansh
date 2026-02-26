import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaBox, FaHome } from 'react-icons/fa';
import { orderService } from '../services';
import { toast } from 'react-toastify';

const OrderConfirmation = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const data = await orderService.getOrderDetail(orderId);
        setOrder(data);
      } catch (error) {
        toast.error('Failed to load order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </main>
    );
  }

  return (
    <main className="pt-20 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-900 p-8 rounded-lg border border-gray-700 text-center space-y-6">
          <FaCheckCircle className="text-green-500 mx-auto" size={64} />
          
          <h1 className="text-4xl font-display font-bold gradient-text">
            Order Confirmed!
          </h1>
          
          <p className="text-gray-400 text-lg">
            Thank you for your order. Your payment has been processed successfully.
          </p>

          {order && (
            <div className="bg-gray-800 p-6 rounded-lg text-left space-y-4">
              <h2 className="font-semibold text-lg font-display">Order Details</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm">Order ID</p>
                  <p className="font-bold text-accent">#{order.id}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Status</p>
                  <p className="font-bold capitalize">{order.status}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total Amount</p>
                  <p className="font-bold text-secondary">₹{order.final_amount}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Order Date</p>
                  <p className="font-bold">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="font-semibold mb-3">Items Ordered</h3>
                <div className="space-y-2">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span className="text-accent">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-700 pt-4">
                <h3 className="font-semibold mb-3">Shipping Address</h3>
                <p className="text-sm text-gray-400">
                  {order.shipping_name}<br />
                  {order.shipping_address}<br />
                  {order.shipping_city}, {order.shipping_state} {order.shipping_pin}<br />
                  {order.shipping_phone}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-4 justify-center pt-6">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <FaBox />
              <span>Track Order</span>
            </button>
            <button
              onClick={() => navigate('/')}
              className="btn-outline flex items-center justify-center space-x-2"
            >
              <FaHome />
              <span>Back Home</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderConfirmation;
