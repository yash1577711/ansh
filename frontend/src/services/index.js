import api from './api';

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register/register/', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login/login/', credentials);
    return response.data;
  },

  logout: async () => {
    const response = await api.post('/auth/logout/logout/');
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/users/profile/my_profile/');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.post('/users/profile/update_profile/', data);
    return response.data;
  },
};

export const productService = {
  getProducts: async (params = {}) => {
    const response = await api.get('/products/', { params });
    return response.data;
  },

  getProductDetail: async (id) => {
    const response = await api.get(`/products/${id}/`);
    return response.data;
  },

  getFeaturedProducts: async () => {
    const response = await api.get('/products/featured/');
    return response.data;
  },

  requestSample: async (productId, data) => {
    const response = await api.post(`/products/${productId}/request_sample/`, data);
    return response.data;
  },

  uploadImages: async (productId, formData) => {
    const response = await api.post(`/products/${productId}/upload_images/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  createProduct: async (data) => {
    const response = await api.post('/products/', data);
    return response.data;
  },

  updateProduct: async (id, data) => {
    const response = await api.patch(`/products/${id}/`, data);
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}/`);
    return response.data;
  },
};

export const orderService = {
  createOrder: async (data) => {
    const response = await api.post('/orders/create_order/', data);
    return response.data;
  },

  verifyPayment: async (data) => {
    const response = await api.post('/orders/verify_payment/', data);
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get('/orders/my_orders/');
    return response.data;
  },

  getOrderDetail: async (id) => {
    const response = await api.get(`/orders/${id}/`);
    return response.data;
  },

  updateOrderStatus: async (id, data) => {
    const response = await api.post(`/orders/${id}/update_status/`, data);
    return response.data;
  },
};

export const companyService = {
  getCompanies: async () => {
    const response = await api.get('/companies/');
    return response.data;
  },
};
