import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaPaperPlane, FaSpinner } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
// 👇 1. Import API gửi tin nhắn
import { sendContact } from '../api/client';

const ContactSection: React.FC = () => {
  const { t } = useTranslation();
  
  // State form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // 👇 2. State loading để khóa nút khi đang gửi
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // 👇 3. Hàm xử lý gửi tin nhắn thật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); // Bắt đầu loading

    try {
      // Gọi API xuống Backend
      await sendContact(formData);
      
      // Thành công
      alert(t('contact.form.success') || "✅ Tin nhắn đã được gửi thành công! Chúng tôi sẽ phản hồi sớm.");
      
      // Reset form về rỗng
      setFormData({ name: '', email: '', message: '' });
      
    } catch (error) {
      console.error("Lỗi gửi liên hệ:", error);
      alert("❌ Gửi thất bại. Vui lòng kiểm tra kết nối hoặc thử lại sau.");
    } finally {
      setLoading(false); // Tắt loading dù thành công hay thất bại
    }
  };

  return (
    <section id="contact" className="bg-brand-navy py-20 border-t border-white/10 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
         <div className="absolute top-20 left-10 w-64 h-64 bg-brand-blue/5 rounded-full blur-3xl"></div>
         <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase">
            {t('contact.title')}
          </h2>
          <p className="text-brand-accent font-medium text-lg tracking-wider uppercase mb-2">
            {t('contact.subtitle')}
          </p>
          <div className="w-24 h-1 bg-brand-blue mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info (Giữ nguyên) */}
          <div className="space-y-8">
            <div className="bg-brand-light p-8 rounded-lg border-l-4 border-brand-accent shadow-lg">
              <h3 className="text-2xl font-bold text-white mb-6">{t('contact.office_title')}</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-brand-navy p-3 rounded-lg text-brand-accent">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-white font-bold uppercase text-sm tracking-wider">{t('contact.address_label')}</h4>
                    <p className="text-gray-400 mt-1">{t('contact.address_value')}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-brand-navy p-3 rounded-lg text-brand-blue">
                    <FaPhone size={20} />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-white font-bold uppercase text-sm tracking-wider">{t('contact.hotline_label')}</h4>
                    <p className="text-gray-400 mt-1">+(84) 123-456-789</p>
                    <p className="text-gray-500 text-sm">{t('contact.hotline_sub')}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-brand-navy p-3 rounded-lg text-purple-400">
                    <FaEnvelope size={20} />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-white font-bold uppercase text-sm tracking-wider">{t('contact.email_label')}</h4>
                    <p className="text-gray-400 mt-1">contact@owpsecurity.com</p>
                    <p className="text-gray-400">support@owpsecurity.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-blue/10 p-6 rounded-lg border border-brand-blue/30">
              <h4 className="text-brand-blue font-bold uppercase mb-2">{t('contact.consult_title')}</h4>
              <p className="text-gray-300 text-sm">
                {t('contact.consult_desc')}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-brand-light p-8 rounded-lg border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-6">{t('contact.form.title')}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">{t('contact.form.name')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-brand-navy border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                  placeholder={t('contact.form.name_placeholder')}
                  required
                  disabled={loading} // Khóa khi đang gửi
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">{t('contact.form.email')}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-brand-navy border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                  placeholder={t('contact.form.email_placeholder')}
                  required
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">{t('contact.form.msg')}</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-brand-navy border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors resize-none"
                  placeholder={t('contact.form.msg_placeholder')}
                  required
                  disabled={loading}
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full font-bold py-4 px-8 rounded-md shadow-lg transition-all transform flex items-center justify-center
                  ${loading 
                    ? 'bg-gray-600 cursor-not-allowed opacity-70' 
                    : 'bg-gradient-to-r from-brand-accent to-teal-600 hover:from-teal-400 hover:to-teal-700 hover:-translate-y-1 text-brand-navy'
                  }`}
              >
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" /> Đang gửi...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="mr-2" /> {t('contact.form.btn')}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;