import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
// 👇 1. IMPORT TRANG PAYMENT
import PaymentPage from './pages/PaymentPage';

// Layout with Footer (For Landing Page)
const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);

// Layout without Footer (For Login/Register)
const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">{children}</main>
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Main Layout routes */}
          <Route path="/" element={<MainLayout><LandingPage /></MainLayout>} />
          
          {/* Auth Layout routes */}
          <Route path="/login" element={<AuthLayout><LoginPage /></AuthLayout>} />
          <Route path="/register" element={<AuthLayout><RegisterPage /></AuthLayout>} />
          
          {/* 👇 2. THÊM ROUTE THANH TOÁN (Để riêng không dùng Layout để tập trung) */}
          <Route path="/payment" element={<PaymentPage />} />
          
          {/* Catch all route - Redirect to Home (Luôn để cuối cùng) */}
          <Route path="*" element={<MainLayout><LandingPage /></MainLayout>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;