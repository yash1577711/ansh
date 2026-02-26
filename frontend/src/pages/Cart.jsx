import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCartStore, useAuthStore } from '../store';
import { orderService } from '../services';
import { toast } from 'react-toastify';

const Cart = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    shipping_name: '',
    shipping_email: '',
    shipping_phone: '',
    shipping_address: '',
    shipping_city: '',
    shipping_state: '',
    shipping_pin: '',
  });

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }

    if (items.length === 0) {
      toast.error('Cart is empty');
      return;
    }

    try {
      setLoading(true);

      const orderData = {
        items: items.map(item => ({
          product_id: item.id,
          quantity: item.quantity,
          price: item.discount_price || item.price,
        })),
        ...shippingInfo,
      };

      const response = await orderService.createOrder(orderData);

      // Razorpay Payment
      const options = {
        key: response.key,
        amount: Math.round(response.amount * 100),
        currency: 'INR',
        name: 'Charmcaster',
        description: 'Light Panel Order',
        order_id: response.razorpay_order_id,
        handler: async (paymentResponse) => {
          try {
            await orderService.verifyPayment({
              razorpay_order_id: paymentResponse.razorpay_order_id,
              razorpay_payment_id: paymentResponse.razorpay_payment_id,
              razorpay_signature: paymentResponse.razorpay_signature,
            });

            toast.success('Payment successful!');
            clearCart();
            navigate(`/order-confirmation/${response.order_id}`);
          } catch {
            toast.error('Payment verification failed');
          }
        },
        prefill: {
          name: shippingInfo.shipping_name,
          email: shippingInfo.shipping_email,
          contact: shippingInfo.shipping_phone,
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error('Failed to process order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <main className="pt-32 min-h-screen flex items-center justify-center px-4 bg-white">
        <div className="text-center">
          <h1 className="text-3xl font-display font-bold text-dark mb-4">Cart Empty</h1>
          <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
          <button
            onClick={() => navigate('/products')}
            className="btn-primary-light"
          >
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-dark mb-8">Shopping Cart</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {items.map(item => (
              <div
                key={item.id}
                className="card p-4 border border-gray-200 flex gap-4 hover:shadow-soft-md transition-shadow"
              >
                <img
                  src={item.featured_image || 'https://via.placeholder.com/80x80?text=Product'}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-dark">{item.name}</h3>
                  <p className="text-gray-600 text-sm">{item.category}</p>
                  <p className="text-primary font-bold mt-2">
                    ₹{item.discount_price || item.price}
                  </p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 transition"
                    title="Remove from cart"
                  >
                    <FaTrash />
                  </button>
                  <div className="flex items-center gap-2 bg-gray-100 rounded px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="text-gray-600 hover:text-primary transition"
                    >
                      <FaMinus size={12} />
                    </button>
                    <span className="w-6 text-center font-semibold text-dark">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="text-gray-600 hover:text-primary transition"
                    >
                      <FaPlus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary & Checkout */}
          <div className="space-y-6">
            {/* Summary */}
            <div className="card p-6 border border-gray-200 space-y-4">
              <h2 className="font-display font-bold text-xl text-dark">Order Summary</h2>
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax (18%)</span>
                  <span className="font-semibold">₹{(getTotalPrice() * 0.18).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">₹500</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg text-dark">
                  <span>Total</span>
                  <span className="text-primary">₹{(getTotalPrice() * 1.18 + 500).toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Shipping Form */}
            <form onSubmit={handleCheckout} className="card p-6 border border-gray-200 space-y-4">
              <h3 className="font-semibold text-dark">Shipping Address</h3>

              <input
                type="text"
                name="shipping_name"
                placeholder="Full Name"
                value={shippingInfo.shipping_name}
                onChange={handleShippingChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                required
              />

              <input
                type="email"
                name="shipping_email"
                placeholder="Email"
                value={shippingInfo.shipping_email}
                onChange={handleShippingChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                required
              />

              <input
                type="tel"
                name="shipping_phone"
                placeholder="Phone"
                value={shippingInfo.shipping_phone}
                onChange={handleShippingChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                required
              />

              <textarea
                name="shipping_address"
                placeholder="Address"
                value={shippingInfo.shipping_address}
                onChange={handleShippingChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400 h-20 resize-none"
                required
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  name="shipping_city"
                  placeholder="City"
                  value={shippingInfo.shipping_city}
                  onChange={handleShippingChange}
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                  required
                />
                <input
                  type="text"
                  name="shipping_state"
                  placeholder="State"
                  value={shippingInfo.shipping_state}
                  onChange={handleShippingChange}
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                  required
                />
              </div>

              <input
                type="text"
                name="shipping_pin"
                placeholder="PIN Code"
                value={shippingInfo.shipping_pin}
                onChange={handleShippingChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="btn-primary-light w-full py-3 font-bold"
              >
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
    </main>
  );
};

export default Cart;
