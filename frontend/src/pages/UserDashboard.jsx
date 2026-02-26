import React, { useEffect, useState } from 'react';
import { FaBox, FaEdit } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { orderService, authService } from '../services';
import { useAuthStore } from '../store';
import { toast } from 'react-toastify';
import { FaSignOutAlt } from "react-icons/fa"

const UserDashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuthStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const data = await orderService.getOrders();
        setOrders(data);
      } catch (error) {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      logout();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  return (
    <main className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold gradient-text">
              Welcome, {user?.username}!
            </h1>
            <p className="text-gray-400 mt-2">{user?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-outline flex items-center space-x-2"
          >
            <FaSignOutAlt />
            <span>Logout</span>
          </button>
        </div>

        {/* Orders */}
        <div className="space-y-6">
          <h2 className="text-2xl font-display font-bold font-semibold flex items-center space-x-2">
            <FaBox className="text-accent" />
            <span>Your Orders</span>
          </h2>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="spinner"></div>
            </div>
          ) : orders.length > 0 ? (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order.id} className="bg-gray-900 p-6 rounded-lg border border-gray-700">
                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-gray-400 text-sm">Order ID</p>
                      <p className="font-bold text-accent">#{order.id}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Date</p>
                      <p className="font-bold">{new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Amount</p>
                      <p className="font-bold text-secondary">₹{order.final_amount}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Status</p>
                      <p className={`font-bold capitalize px-3 py-1 rounded inline-block ${
                        order.status === 'delivered'
                          ? 'bg-green-900 text-green-300'
                          : order.status === 'cancelled'
                          ? 'bg-red-900 text-red-300'
                          : 'bg-blue-900 text-blue-300'
                      }`}>
                        {order.status}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-gray-700 pt-4">
                    <h4 className="font-semibold mb-2">Items</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {order.items.map(item => (
                        <div key={item.id} className="text-sm">
                          <p className="font-semibold">{item.product.name}</p>
                          <p className="text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {order.tracking?.length > 0 && (
                    <div className="border-t border-gray-700 mt-4 pt-4">
                      <h4 className="font-semibold mb-2 text-sm">Tracking</h4>
                      <div className="space-y-2">
                        {order.tracking.map((track, idx) => (
                          <div key={idx} className="text-xs text-gray-400">
                            <p className="font-semibold text-light capitalize">{track.status}</p>
                            <p>{track.description}</p>
                            <p className="text-gray-500">{new Date(track.timestamp).toLocaleString()}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-900 rounded-lg border border-gray-700">
              <p className="text-gray-400 mb-4">No orders yet</p>
              <button
                onClick={() => navigate('/products')}
                className="btn-primary"
              >
                Start Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default UserDashboard;
