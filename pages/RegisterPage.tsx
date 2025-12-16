import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
// 👇 Thêm FaPhone
import { FaLock, FaUser, FaEnvelope, FaSpinner, FaPhone } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  // 👇 Thêm state phone
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoadingLocal, setIsLoadingLocal] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
        return setError(t('auth.register.error_match') || "Mật khẩu không khớp");
    }

    setIsLoadingLocal(true);
    try {
      // 👇 Truyền thêm phone vào hàm register
      await register(email, password, name, phone);
      navigate('/'); 
    } catch (err: any) {
      const msg = err.response?.data?.detail || t('auth.register.error_fail') || "Đăng ký thất bại";
      setError(msg);
    } finally {
      setIsLoadingLocal(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-navy flex items-center justify-center px-4 pt-20 pb-12 relative overflow-hidden">
       <div className="absolute inset-0 circuit-bg opacity-5 pointer-events-none"></div>
       
      <div className="max-w-md w-full space-y-8 bg-brand-light p-8 rounded-lg border border-brand-blue/20 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-wider">{t('auth.register.title')}</h2>
          <p className="mt-2 text-sm text-gray-400">
            {t('auth.register.subtitle')}
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-500/20 border border-red-500 text-red-200 text-sm p-3 rounded flex items-center">
              ⚠️ {error}
            </div>
          )}
          <div className="rounded-md shadow-sm space-y-4">
            
            {/* Input Họ tên */}
            <div className="relative">
              <label htmlFor="name" className="sr-only">Họ tên</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaUser className="text-gray-500" />
              </div>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="appearance-none relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white bg-brand-navy rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm transition-colors"
                placeholder={t('auth.register.name_ph') || "Họ và tên"}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Input Email */}
             <div className="relative">
              <label htmlFor="email-address" className="sr-only">Email</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaEnvelope className="text-gray-500" />
              </div>
              <input
                id="email-address"
                name="email"
                type="email"
                required
                className="appearance-none relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white bg-brand-navy rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm transition-colors"
                placeholder={t('auth.register.email_ph')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* 👇 THÊM INPUT SỐ ĐIỆN THOẠI */}
            <div className="relative">
              <label htmlFor="phone" className="sr-only">Số điện thoại</label>
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaPhone className="text-gray-500" />
              </div>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="appearance-none relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white bg-brand-navy rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm transition-colors"
                placeholder="Số điện thoại"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* Input Mật khẩu */}
            <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaLock className="text-gray-500" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white bg-brand-navy rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm transition-colors"
                placeholder={t('auth.register.pass_ph')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Input Nhập lại mật khẩu */}
            <div className="relative">
              <label htmlFor="confirm-password" className="sr-only">Confirm Password</label>
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaLock className="text-gray-500" />
              </div>
              <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
                className="appearance-none relative block w-full px-3 py-3 pl-10 border border-gray-700 placeholder-gray-500 text-white bg-brand-navy rounded-md focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm transition-colors"
                placeholder={t('auth.register.confirm_pass_ph')}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoadingLocal}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-md text-brand-navy bg-brand-blue hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-all uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoadingLocal ? (
                <span className="flex items-center gap-2">
                  <FaSpinner className="animate-spin" /> {t('auth.register.processing')}
                </span>
              ) : t('auth.register.btn')}
            </button>
          </div>
        </form>
        
        <div className="text-center text-sm">
           <p className="text-gray-400">
             {t('auth.register.has_account')} {' '}
             <Link to="/login" className="font-medium text-brand-accent hover:text-brand-blue">
               {t('auth.register.login_now')}
             </Link>
           </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;