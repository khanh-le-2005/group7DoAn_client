import axios from 'axios';

// 👇 Tự động lấy URL từ file .env
const API_URL = import.meta.env.PROD 
  ? 'https://admin.internquangcao.site/api'  // 👈 QUAN TRỌNG: Trỏ về domain của Admin
  : 'http://127.0.0.1:8000';                 // Localhost khi dev

export const publicClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Định nghĩa kiểu dữ liệu cho Plan
export interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  duration: string;
  features: string[];
  type: string;
}

// 1. Hàm lấy danh sách gói cước
export const getPublicPlans = async () => {
  const response = await publicClient.get('/plans');
  return response.data as Plan[];
};

// 2. Hàm Đăng nhập
export const loginCustomerApi = async (email: string, password: string) => {
  const formData = new URLSearchParams();
  formData.append('username', email); 
  formData.append('password', password);

  const response = await publicClient.post('/auth/customer/login', formData, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
  
  return response.data;
};

// 3. Hàm Đăng ký (BẠN ĐANG THIẾU CÁI NÀY)
export const registerCustomerApi = async (data: { name: string; email: string; password: string; phone: string }) => {
  const response = await publicClient.post('/auth/customer/register', data);
  return response.data;
};

export const createPayment = async (data: any) => {
  // Gọi vào endpoint tạo thanh toán bên Backend
  const response = await publicClient.post('/payments', data);
  return response.data;
};
export const sendContact = async (data: { name: string; email: string; message: string }) => {
  const response = await publicClient.post('/contacts', data);
  return response.data;
};


// Tìm hàm registerCustomerApi và sửa thành: