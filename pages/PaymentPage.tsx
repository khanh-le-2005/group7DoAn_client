import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaCheck, FaArrowLeft, FaUniversity, FaSpinner, FaMoneyBillWave } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
// Import API để lưu lịch sử
import { Plan, createPayment } from '../api/client';

const PaymentPage: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  // Lấy thông tin gói cước từ state truyền sang
  const selectedPlan = location.state?.plan as Plan;

  // Bảo vệ: Nếu người dùng vào thẳng link mà không chọn gói -> Đẩy về trang chủ
  useEffect(() => {
    if (!selectedPlan) {
      navigate('/');
    }
  }, [selectedPlan, navigate]);

  // Nếu chưa có plan thì không render gì cả (đợi redirect)
  if (!selectedPlan) return null;

  // 👇 THÔNG TIN TÀI KHOẢN NHẬN TIỀN (SỬA LẠI CHO ĐÚNG CỦA BẠN)
  const MY_BANK = {
    BANK_ID: 'MB',            // Mã ngân hàng (MB, VCB, TCB...)
    ACCOUNT_NO: '183903535', // Số tài khoản
    TEMPLATE: 'compact2',     // Mẫu QR
    ACCOUNT_NAME: 'ADMIN HE THONG' // Tên chủ tài khoản (Viết hoa không dấu)
  };

  // Hàm tạo link QR Code
  const getQrUrl = () => {
    const amount = selectedPlan.price;
    // Nội dung chuyển khoản: Tên user + Tên gói
    const userName = user?.name ? user.name : 'Khach';
    const content = `${userName} mua ${selectedPlan.name}`.replace(/\s+/g, '%20'); // Encode URL
    
    return `https://img.vietqr.io/image/${MY_BANK.BANK_ID}-${MY_BANK.ACCOUNT_NO}-${MY_BANK.TEMPLATE}.png?amount=${amount}&addInfo=${content}&accountName=${MY_BANK.ACCOUNT_NAME}`;
  };

  // Xử lý khi bấm nút "TÔI ĐÃ CHUYỂN KHOẢN"
  const handleConfirm = async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // 1. Chuẩn bị dữ liệu để lưu vào Database
      const paymentData = {
        customer_name: user?.name || 'Khách vãng lai',
        amount: selectedPlan.price,
        method: 'Chuyển khoản Ngân hàng',
        status: 'completed', // Giả lập trạng thái thành công
        date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
        invoice_id: `INV-${Date.now().toString().slice(-6)}` // Mã hóa đơn ngẫu nhiên
      };

      // 2. Gọi API backend để lưu
      await createPayment(paymentData);

      alert("✅ Giao dịch thành công! Đang chuyển hướng về trang quản lý...");
      
      // 3. Chuyển hướng sang ADMIN PANEL (Port 3001)
      // Dùng window.location.href vì đây là chuyển sang tên miền/cổng khác
      window.location.href = 'http://localhost:3001/plans-payments';

    } catch (error) {
      console.error("Lỗi thanh toán:", error);
      alert("⚠️ Đã xảy ra lỗi khi lưu thông tin. Vui lòng liên hệ bộ phận hỗ trợ.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white max-w-4xl w-full rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        
        {/* CỘT TRÁI: THÔNG TIN ĐƠN HÀNG */}
        <div className="bg-slate-900 p-8 text-white md:w-2/5 flex flex-col justify-between relative overflow-hidden">
          {/* Hiệu ứng nền */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}>
          </div>
          
          <div>
            <button 
              onClick={() => navigate(-1)} 
              className="flex items-center text-gray-300 hover:text-white mb-8 transition-colors text-sm font-medium"
            >
              <FaArrowLeft className="mr-2" /> Quay lại
            </button>
            
            <h2 className="text-2xl font-bold mb-2">Thông tin đơn hàng</h2>
            <p className="text-blue-200 text-sm mb-6">Vui lòng kiểm tra kỹ trước khi thanh toán</p>
            
            <div className="space-y-4">
              <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm">
                <p className="text-xs text-gray-400 mb-1">Gói dịch vụ</p>
                <p className="text-xl font-bold text-white">{selectedPlan.name}</p>
              </div>
              
              <div className="flex gap-4">
                <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm flex-1">
                  <p className="text-xs text-gray-400 mb-1">Thời hạn</p>
                  <p className="font-medium">{selectedPlan.duration || 'Tháng'}</p>
                </div>
                <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm flex-1">
                  <p className="text-xs text-gray-400 mb-1">Loại gói</p>
                  <p className="font-medium">{selectedPlan.type || 'Basic'}</p>
                </div>
              </div>

              <div className="bg-white/10 p-4 rounded-lg backdrop-blur-sm border border-blue-400/30">
                <p className="text-xs text-gray-400 mb-1">Tổng thanh toán</p>
                <p className="text-3xl font-extrabold text-blue-400">
                  {new Intl.NumberFormat('vi-VN').format(selectedPlan.price)} <span className="text-sm font-normal text-white">VND</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500">
            <p>* Gói cước sẽ được kích hoạt tự động sau khi hệ thống nhận được tiền.</p>
          </div>
        </div>

        {/* CỘT PHẢI: MÃ QR & HƯỚNG DẪN */}
        <div className="p-8 md:w-3/5 bg-white flex flex-col items-center justify-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FaUniversity className="text-blue-600" /> Chuyển khoản Ngân hàng
          </h3>

          <p className="text-gray-500 text-sm mb-4">Quét mã QR bằng ứng dụng ngân hàng</p>

          <div className="border-2 border-blue-100 rounded-xl p-2 shadow-lg mb-6 hover:border-blue-600 transition-colors duration-300 bg-white">
            <img 
              src={getQrUrl()} 
              alt="QR Code Payment" 
              className="w-56 h-56 object-contain"
            />
          </div>

          {/* Thông tin chi tiết text */}
          <div className="w-full bg-slate-50 p-4 rounded-lg border border-slate-200 mb-6 text-sm">
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Ngân hàng</span>
              <span className="font-bold text-slate-800">MB Bank (Quân Đội)</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Số tài khoản</span>
              <span className="font-bold text-slate-800 tracking-wider text-lg">{MY_BANK.ACCOUNT_NO}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-500">Chủ tài khoản</span>
              <span className="font-bold text-slate-800 uppercase">{MY_BANK.ACCOUNT_NAME}</span>
            </div>
            <div className="flex justify-between py-2 items-start">
              <span className="text-slate-500 whitespace-nowrap mr-2">Nội dung CK</span>
              <span className="font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded text-right break-words">
                {user?.name || 'KH'} mua {selectedPlan.name}
              </span>
            </div>
          </div>

          <button 
            onClick={handleConfirm}
            disabled={isProcessing}
            className={`w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98] flex justify-center items-center gap-2 ${isProcessing ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isProcessing ? (
              <> <FaSpinner className="animate-spin" /> Đang xử lý giao dịch... </>
            ) : (
              <> <FaCheck /> TÔI ĐÃ CHUYỂN KHOẢN </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};

export default PaymentPage;