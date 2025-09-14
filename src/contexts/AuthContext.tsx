'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, AuthState, LoginCredentials, RegisterCredentials, ApiResponse, AuthResponse } from '../types';

// Temporary mock authAPI until import issue is resolved
const authAPI = {
  login: async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
    // Mock successful login for testing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      username: credentials.email.split('@')[0],
      email: credentials.email,
      firstName: 'Test',
      lastName: 'User',
      role: 'user' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const mockToken = 'mock-jwt-token-' + Date.now();
    
    return {
      success: true,
      data: {
        user: mockUser,
        token: mockToken,
      },
    };
  },
  
  register: async (credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>> => {
    // Mock successful registration for testing
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      username: credentials.username,
      email: credentials.email,
      firstName: credentials.firstName || '',
      lastName: credentials.lastName || '',
      role: 'user' as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const mockToken = 'mock-jwt-token-' + Date.now();
    
    return {
      success: true,
      data: {
        user: mockUser,
        token: mockToken,
      },
    };
  },
};

// Auth Actions
type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAILURE' }
  | { type: 'LOGOUT' }
  | { type: 'REGISTER_START' }
  | { type: 'REGISTER_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'REGISTER_FAILURE' }
  | { type: 'LOAD_USER'; payload: { user: User; token: string } };

// Auth Context Type
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<ApiResponse<AuthResponse>>;
  register: (credentials: RegisterCredentials) => Promise<ApiResponse<AuthResponse>>;
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
}

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
};

// Auth reducer
function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
    case 'REGISTER_START':
      return {
        ...state,
        isLoading: true,
      };

    case 'LOGIN_SUCCESS':
    case 'REGISTER_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };

    case 'LOGIN_FAILURE':
    case 'REGISTER_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      };

    case 'LOAD_USER':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
      };

    default:
      return state;
  }
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Auth Provider
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);
  const [isLoginModalOpen, setIsLoginModalOpen] = React.useState(false);

  // Load user from localStorage on mount (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('ophelia-token');
      const userData = localStorage.getItem('ophelia-user');
      
      if (token && userData) {
        try {
          const user = JSON.parse(userData);
          dispatch({ type: 'LOAD_USER', payload: { user, token } });
        } catch (error) {
          console.error('Error loading user from localStorage:', error);
          localStorage.removeItem('ophelia-token');
          localStorage.removeItem('ophelia-user');
        }
      }
    }
  }, []);

  const login = async (credentials: LoginCredentials): Promise<ApiResponse<AuthResponse>> => {
    dispatch({ type: 'LOGIN_START' });
    
    try {
      const response = await authAPI.login(credentials);
      
      if (response.success && response.data) {
        const { user, token } = response.data;
        
        // Save to localStorage
        localStorage.setItem('ophelia-token', token);
        localStorage.setItem('ophelia-user', JSON.stringify(user));
        
        dispatch({ type: 'LOGIN_SUCCESS', payload: { user, token } });
        setIsLoginModalOpen(false);
        
        return response;
      } else {
        dispatch({ type: 'LOGIN_FAILURE' });
        return response;
      }
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      return {
        success: false,
        error: 'Login failed. Please try again.',
      };
    }
  };

  const register = async (credentials: RegisterCredentials): Promise<ApiResponse<AuthResponse>> => {
    dispatch({ type: 'REGISTER_START' });
    
    try {
      const response = await authAPI.register(credentials);
      
      if (response.success && response.data) {
        const { user, token } = response.data;
        
        // Save to localStorage (client-side only)
        if (typeof window !== 'undefined') {
          localStorage.setItem('ophelia-token', token);
          localStorage.setItem('ophelia-user', JSON.stringify(user));
        }
        
        dispatch({ type: 'REGISTER_SUCCESS', payload: { user, token } });
        setIsLoginModalOpen(false);
        
        return response;
      } else {
        dispatch({ type: 'REGISTER_FAILURE' });
        return response;
      }
    } catch (error) {
      dispatch({ type: 'REGISTER_FAILURE' });
      return {
        success: false,
        error: 'Registration failed. Please try again.',
      };
    }
  };

  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ophelia-token');
      localStorage.removeItem('ophelia-user');
    }
    dispatch({ type: 'LOGOUT' });
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    isLoginModalOpen,
    openLoginModal,
    closeLoginModal,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
