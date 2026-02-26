import React, { useEffect, useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaCog } from 'react-icons/fa';
import { useAuthStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { productService, orderService } from '../services';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'led_panel',
    description: '',
    price: '',
    discount_price: '',
    stock: '',
  });

  useEffect(() => {
    if (!user?.profile?.is_admin) {
      navigate('/dashboard');
      return;
    }
    
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsData, ordersData] = await Promise.all([
        productService.getProducts({ ordering: '-created_at' }),
        orderService.getOrders(),
      ]);
      setProducts(productsData.results || productsData);
      setOrders(ordersData);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await productService.updateProduct(editingProduct.id, formData);
        toast.success('Product updated successfully');
      } else {
        await productService.createProduct(formData);
        toast.success('Product created successfully');
      }
      setFormData({
        name: '',
        category: 'led_panel',
        description: '',
        price: '',
        discount_price: '',
        stock: '',
      });
      setEditingProduct(null);
      setShowProductForm(false);
      await fetchData();
    } catch (error) {
      toast.error('Failed to save product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await productService.deleteProduct(id);
        toast.success('Product deleted');
        await fetchData();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await orderService.updateOrderStatus(orderId, { status: newStatus });
      toast.success('Order status updated');
      await fetchData();
    } catch (error) {
      toast.error('Failed to update order');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      discount_price: product.discount_price || '',
      stock: product.stock,
    });
    setShowProductForm(true);
  };

  if (loading) {
    return (
      <main className="pt-20 min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </main>
    );
  }

  return (
    <main className="pt-20 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold gradient-text flex items-center space-x-2">
            <FaCog className="text-accent" />
            <span>Admin Dashboard</span>
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 border-b border-gray-700">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'products'
                ? 'border-b-2 border-accent text-accent'
                : 'text-gray-400 hover:text-light'
            }`}
          >
            Products
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === 'orders'
                ? 'border-b-2 border-accent text-accent'
                : 'text-gray-400 hover:text-light'
            }`}
          >
            Orders
          </button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <button
              onClick={() => {
                setShowProductForm(!showProductForm);
                setEditingProduct(null);
                setFormData({
                  name: '',
                  category: 'led_panel',
                  description: '',
                  price: '',
                  discount_price: '',
                  stock: '',
                });
              }}
              className="btn-primary flex items-center space-x-2"
            >
              <FaPlus />
              <span>Add New Product</span>
            </button>

            {showProductForm && (
              <form
                onSubmit={handleProductSubmit}
                className="bg-gray-900 p-6 rounded-lg border border-gray-700 space-y-4"
              >
                <h3 className="font-display font-bold text-lg">
                  {editingProduct ? 'Edit Product' : 'New Product'}
                </h3>

                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className="form-input w-full"
                  required
                />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  className="form-input w-full"
                >
                  <option value="led_panel">LED Panel</option>
                  <option value="rgb_panel">RGB Panel</option>
                  <option value="smart_panel">Smart Panel</option>
                  <option value="decorative">Decorative Light</option>
                </select>

                <textarea
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleFormChange}
                  className="form-input w-full h-24 resize-none"
                  required
                />

                <div className="grid md:grid-cols-3 gap-4">
                  <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={formData.price}
                    onChange={handleFormChange}
                    className="form-input"
                    step="0.01"
                    required
                  />
                  <input
                    type="number"
                    name="discount_price"
                    placeholder="Discount Price (optional)"
                    value={formData.discount_price}
                    onChange={handleFormChange}
                    className="form-input"
                    step="0.01"
                  />
                  <input
                    type="number"
                    name="stock"
                    placeholder="Stock"
                    value={formData.stock}
                    onChange={handleFormChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="flex space-x-4">
                  <button type="submit" className="btn-primary">
                    {editingProduct ? 'Update' : 'Add'} Product
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProductForm(false);
                      setEditingProduct(null);
                    }}
                    className="btn-outline"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Products List */}
            <div className="space-y-4">
              {products.map(product => (
                <div
                  key={product.id}
                  className="bg-gray-900 p-4 rounded-lg border border-gray-700 flex justify-between items-center"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-gray-400 text-sm">{product.category}</p>
                    <div className="flex space-x-4 mt-2 text-sm">
                      <span>₹{product.price}</span>
                      <span className="text-green-400">Stock: {product.stock}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="btn-outline p-2"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="bg-red-900 hover:bg-red-800 text-white px-4 py-2 rounded transition"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.map(order => (
              <div
                key={order.id}
                className="bg-gray-900 p-6 rounded-lg border border-gray-700 space-y-4"
              >
                <div className="grid md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-gray-400 text-sm">Order #</p>
                    <p className="font-bold text-accent">{order.id}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Customer</p>
                    <p className="font-bold">{order.shipping_name}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Amount</p>
                    <p className="font-bold text-secondary">₹{order.final_amount}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <select
                      value={order.status}
                      onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                      className="form-input text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                  <h4 className="font-semibold mb-2">Items</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {order.items.map(item => (
                      <div key={item.id} className="text-sm">
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-gray-400">Qty: {item.quantity} × ₹{item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-4 text-sm">
                  <p className="text-gray-400">
                    <strong>Address:</strong> {order.shipping_address}, {order.shipping_city}, {order.shipping_state} {order.shipping_pin}
                  </p>
                  <p className="text-gray-400">
                    <strong>Contact:</strong> {order.shipping_phone} | {order.shipping_email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default AdminDashboard;
