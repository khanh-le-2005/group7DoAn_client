import React, { useEffect, useState } from 'react';
import { FaCheck, FaExternalLinkAlt, FaSpinner } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { getPublicPlans, Plan } from '../api/client';

const PricingSection: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Khởi tạo là mảng rỗng [] ngay từ đầu
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPlans = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      const data = await getPublicPlans();

      // 👇 CHỈ GÁN NẾU LÀ MẢNG, NẾU KHÔNG THÌ GÁN RỖNG
      if (Array.isArray(data)) {
        const sorted = data.sort((a: any, b: any) => {
           if (a.type?.toLowerCase() === 'enterprise') return 1;
           if (b.type?.toLowerCase() === 'enterprise') return -1;
           return a.price - b.price;
        });
        setPlans(sorted);
      } else {
         console.warn("API Data Invalid:", data);
         setPlans([]); 
      }
    } catch (error) {
      console.error("API Error:", error);
      setPlans([]);
    } finally {
      if (!isBackground) setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans(false);
    const interval = setInterval(() => fetchPlans(true), 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePlanAction = (plan: Plan) => {
    const isEnterprise = plan.type?.toLowerCase() === 'enterprise';
    if (plan.price === 0 || isEnterprise) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      if (isAuthenticated) {
        navigate('/payment', { state: { plan: plan } });
      } else {
        if(window.confirm(t('auth.login_required') || "Đăng nhập?")) {
            navigate('/login');
        }
      }
    }
  };

  const formatPrice = (plan: Plan) => {
    const isEnterprise = plan.type?.toLowerCase() === 'enterprise';
    if (isEnterprise || !plan.price) return t('pricing.contact') || "Liên hệ";
    return new Intl.NumberFormat('vi-VN').format(Number(plan.price));
  };

  const getPlanDisplayInfo = (plan: Plan) => {
    const typeKey = plan.type?.toLowerCase();
    let translatedName = plan.name;
    // 👇 Ép kiểu mảng rỗng nếu null
    let translatedFeatures = Array.isArray(plan.features) ? plan.features : [];
    let buttonText = t('pricing.basic.btn');

    if (['basic', 'vip', 'enterprise', 'pro', 'premium'].includes(typeKey || '')) {
        translatedName = t(`pricing.${typeKey}.name`);
        const featuresFromLang = t(`pricing.${typeKey}.features`, { returnObjects: true });
        if (Array.isArray(featuresFromLang)) translatedFeatures = featuresFromLang as string[];
        buttonText = t(`pricing.${typeKey}.btn`);
    }
    return { name: translatedName, features: translatedFeatures, btnText: buttonText };
  };

  return (
    <section id="pricing" className="bg-brand-navy py-20 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ... (Tiêu đề giữ nguyên) ... */}

        {loading && plans.length === 0 ? (
          <div className="flex justify-center py-20"><FaSpinner className="animate-spin text-brand-blue text-3xl" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* 👇 DÙNG DẤU HỎI ? VÀ KIỂM TRA MẢNG TRƯỚC KHI MAP */}
            {Array.isArray(plans) && plans.map((plan, index) => {
              const { name, features, btnText } = getPlanDisplayInfo(plan);
              const isHighlight = index === 1 || plan.name?.toLowerCase().includes('premium');
              const isEnterprise = plan.type?.toLowerCase() === 'enterprise';
              
              return (
                <div key={plan.id || index} className={`relative flex flex-col bg-brand-light rounded-2xl transition-all duration-300 ${isHighlight ? 'border-2 border-brand-accent shadow-lg md:scale-110 z-10 py-6' : 'border border-gray-700 hover:border-brand-blue/50'}`}>
                  {isHighlight && <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-accent text-brand-navy font-bold px-4 py-1 rounded-full text-sm uppercase shadow-lg">RECOMMENDED</div>}
                  <div className="p-8 border-b border-white/10 text-center">
                    <h3 className="text-xl font-bold text-white uppercase mb-2">{name}</h3>
                    <div className="flex items-center justify-center my-4">
                      <span className="text-3xl font-extrabold text-brand-blue">{formatPrice(plan)}</span>
                    </div>
                  </div>
                  <div className="p-8 flex-1">
                    <ul className="space-y-4">
                      {/* 👇 DÙNG DẤU HỎI ? Ở ĐÂY NỮA */}
                      {features?.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="text-brand-accent mr-2">✔</span>
                          <span className="text-sm text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-8 pt-0 mt-auto">
                    <button onClick={() => handlePlanAction(plan)} className="w-full py-3 bg-brand-navy border border-brand-blue text-brand-blue rounded font-bold hover:bg-brand-blue hover:text-white transition-all">
                      {btnText}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default PricingSection;