import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';
// Import API thật
import { loginCustomerApi, registerCustomerApi } from '../api/client';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  // 👇 CẬP NHẬT: Thêm tham số phone vào interface
  register: (email: string, password: string, name: string, phone: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 1. Export AuthProvider
export const AuthProvider = ({ children }: { children?: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // Tự động kiểm tra đăng nhập khi F5
  useEffect(() => {
    try {
      const token = localStorage.getItem('customer_token');
      const savedUser = localStorage.getItem('customer_user');

      if (token && savedUser) {
        setState({
          user: JSON.parse(savedUser),
          isAuthenticated: true,
          isLoading: false,
        });
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error("Lỗi khôi phục phiên đăng nhập:", error);
      localStorage.removeItem('customer_token');
      localStorage.removeItem('customer_user');
      setState({ user: null, isAuthenticated: false, isLoading: false });
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const data = await loginCustomerApi(email, password);
      
      localStorage.setItem('customer_token', data.access_token);
      localStorage.setItem('customer_user', JSON.stringify(data.user));
      
      setState({
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      throw error;
    }
  };

  // 👇 CẬP NHẬT HÀM REGISTER
  const register = async (email: string, password: string, name: string, phone: string) => {
    try {
      // Truyền đủ 4 tham số (bao gồm phone) sang API
      const data = await registerCustomerApi({ email, password, name, phone });
      
      // Đăng ký xong -> Lưu token và tự động đăng nhập
      localStorage.setItem('customer_token', data.access_token);
      localStorage.setItem('customer_user', JSON.stringify(data.user));
      
      setState({
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('customer_token');
    localStorage.removeItem('customer_user');
    
    setState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
    
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 2. Export useAuth
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};