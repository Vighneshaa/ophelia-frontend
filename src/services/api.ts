const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Generic API function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add auth token if available (client-side only)
  const token = typeof window !== 'undefined' ? localStorage.getItem('ophelia-token') : null;
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// Product API functions
export const productApi = {
  // Get all products with optional filters
  getProducts: async (params?: {
    category?: string;
    featured?: boolean;
    inStock?: boolean;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) => {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    const queryString = queryParams.toString();
    const endpoint = `/products${queryString ? `?${queryString}` : ''}`;
    
    return apiRequest<{
      products: Product[];
      pagination: {
        currentPage: number;
        totalPages: number;
        totalProducts: number;
        hasNext: boolean;
        hasPrev: boolean;
      };
    }>(endpoint);
  },

  // Get featured products
  getFeaturedProducts: () => 
    apiRequest<Product[]>('/products/featured'),

  // Get single product by ID
  getProduct: (id: string) => 
    apiRequest<Product>(`/products/${id}`),

  // Create new product (admin only)
  createProduct: (productData: Partial<Product>) =>
    apiRequest<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    }),

  // Update product (admin only)
  updateProduct: (id: string, productData: Partial<Product>) =>
    apiRequest<Product>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    }),

  // Delete product (admin only)
  deleteProduct: (id: string) =>
    apiRequest<{ message: string }>(`/products/${id}`, {
      method: 'DELETE',
    }),
};

// Category API functions
export const categoryApi = {
  // Get all categories
  getCategories: (active?: boolean) => {
    const queryParams = active !== undefined ? `?active=${active}` : '';
    return apiRequest<Category[]>(`/categories${queryParams}`);
  },

  // Get single category by ID or slug
  getCategory: (id: string) => 
    apiRequest<Category>(`/categories/${id}`),

  // Create new category (admin only)
  createCategory: (categoryData: Partial<Category>) =>
    apiRequest<Category>('/categories', {
      method: 'POST',
      body: JSON.stringify(categoryData),
    }),

  // Update category (admin only)
  updateCategory: (id: string, categoryData: Partial<Category>) =>
    apiRequest<Category>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(categoryData),
    }),

  // Delete category (admin only)
  deleteCategory: (id: string) =>
    apiRequest<{ message: string }>(`/categories/${id}`, {
      method: 'DELETE',
    }),
};

// Authentication API functions
export const authApi = {
  // Register new user
  register: (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      zipCode?: string;
      country?: string;
    };
  }) =>
    apiRequest<{
      message: string;
      user: User;
      token: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  // Login user
  login: (credentials: { email: string; password: string }) =>
    apiRequest<{
      message: string;
      user: User;
      token: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  // Get user profile
  getProfile: () => 
    apiRequest<User>('/auth/profile'),

  // Update user profile
  updateProfile: (userData: Partial<User>) =>
    apiRequest<{
      message: string;
      user: User;
    }>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),
};

// Order API functions
export const orderApi = {
  // Get all orders (user's orders or all orders for admin)
  getOrders: () => 
    apiRequest<Order[]>('/orders'),

  // Get single order by ID
  getOrder: (id: string) => 
    apiRequest<Order>(`/orders/${id}`),

  // Create new order
  createOrder: (orderData: {
    items: {
      product: string;
      quantity: number;
      price: number;
    }[];
    shippingAddress: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      street: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    paymentInfo: {
      method: 'credit_card' | 'paypal' | 'stripe';
      transactionId?: string;
    };
    subtotal: number;
    shippingCost?: number;
    tax?: number;
  }) =>
    apiRequest<{
      message: string;
      order: Order;
    }>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),

  // Update order status (admin only)
  updateOrderStatus: (id: string, status: string) =>
    apiRequest<{
      message: string;
      order: Order;
    }>(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    }),
};

// Health check
export const healthApi = {
  check: () => 
    apiRequest<{
      status: string;
      message: string;
      timestamp: string;
    }>('/health'),
};

// Type definitions
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: {
    url: string;
    alt: string;
  }[];
  inStock: boolean;
  stockQuantity: number;
  featured: boolean;
  specifications: {
    burnTime: string;
    size: string;
    weight: string;
    scent: string;
    waxType: string;
  };
  tags: string[];
  rating: {
    average: number;
    count: number;
  };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  image: {
    url: string;
    alt: string;
  };
  isActive: boolean;
  sortOrder: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  role: 'customer' | 'admin';
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  items: {
    product: string;
    quantity: number;
    price: number;
  }[];
  shippingAddress: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentInfo: {
    method: string;
    transactionId?: string;
    status: 'pending' | 'completed' | 'failed' | 'refunded';
  };
  orderStatus: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Authentication API
export const authAPI = {
  // Login user
  login: async (credentials: { email: string; password: string }) => {
    try {
      const response = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      });
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Login failed',
      };
    }
  },

  // Register user
  register: async (userData: {
    username: string;
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
  }) => {
    try {
      const response = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Registration failed',
      };
    }
  },

  // Get current user profile
  getProfile: async () => {
    try {
      const response = await apiRequest('/auth/profile');
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to get profile',
      };
    }
  },

  // Update user profile
  updateProfile: async (userData: {
    username?: string;
    email?: string;
    firstName?: string;
    lastName?: string;
  }) => {
    try {
      const response = await apiRequest('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(userData),
      });
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to update profile',
      };
    }
  },

  // Change password
  changePassword: async (passwordData: {
    currentPassword: string;
    newPassword: string;
  }) => {
    try {
      const response = await apiRequest('/auth/change-password', {
        method: 'PUT',
        body: JSON.stringify(passwordData),
      });
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Failed to change password',
      };
    }
  },

  // Logout (if needed for server-side logout)
  logout: async () => {
    try {
      const response = await apiRequest('/auth/logout', {
        method: 'POST',
      });
      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || 'Logout failed',
      };
    }
  },
};
