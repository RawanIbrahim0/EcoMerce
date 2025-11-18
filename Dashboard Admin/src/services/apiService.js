import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Handle 401 responses
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('adminToken');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authService = {
    login: (email, password) =>
        apiClient.post('/auth/login', { email, password }),
    register: (name, email, password) =>
        apiClient.post('/auth/register', { name, email, password }),
};

export const productService = {
    getAllProducts: (params) =>
        apiClient.get('/products', { params }),
    getProductById: (id) =>
        apiClient.get(`/products/${id}`),
    createProduct: (data) =>
        apiClient.post('/products', data),
    updateProduct: (id, data) =>
        apiClient.put(`/products/${id}`, data),
    deleteProduct: (id) =>
        apiClient.delete(`/products/${id}`),
};

export const orderService = {
    getAllOrders: () =>
        apiClient.get('/orders/all'),
    getOrderById: (id) =>
        apiClient.get(`/orders/${id}`),
    createOrder: (data) =>
        apiClient.post('/orders', data),
};

export const userService = {
    getProfile: () =>
        apiClient.get('/users/profile'),
    updateProfile: (data) =>
        apiClient.put('/users/profile', data),
};

// Admin-specific user management service
export const adminUserService = {
    getAllUsers: () =>
        apiClient.get('/admin/users'),
    getUserById: (id) =>
        apiClient.get(`/admin/users/${id}`),
    updateUserRole: (id, role) =>
        apiClient.put(`/admin/users/${id}`, { role }),
    deleteUser: (id) =>
        apiClient.delete(`/admin/users/${id}`),
};

// Stats service for dashboard
export const statsService = {
    getStats: () =>
        apiClient.get('/admin/stats'),
};

export default apiClient;
