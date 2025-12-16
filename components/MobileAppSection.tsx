import React from 'react';
import { FaApple, FaGooglePlay, FaBell, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const MobileAppSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section id="mobile-app" className="bg-gradient-to-b from-brand-navy to-brand-light py-20 relative overflow-hidden scroll-mt-20">
      {/* Background decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Content Side */}
          <div className="space-y-8 relative z-10">
            <div className="inline-block bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-1">
              <span className="text-brand-accent text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                {t('mobile.badge')}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
              {t('mobile.title_1')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-accent">
                {t('mobile.title_2')}
              </span>
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              {t('mobile.desc')}
            </p>

            <ul className="space-y-4">
              {[
                t('mobile.features.realtime'),
                t('mobile.features.dashboard'),
                t('mobile.features.ticket'),
                t('mobile.features.2fa')
              ].map((item, index) => (
                <li key={index} className="flex items-center text-gray-300">
                  <FaCheckCircle className="text-brand-accent mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-4">
              <button className="flex items-center bg-white text-brand-navy rounded-lg px-5 py-3 hover:bg-gray-100 transition shadow-lg border border-transparent hover:border-brand-blue/50 group">
                <FaApple className="text-3xl mr-3 group-hover:scale-110 transition-transform" />
                <div className="text-left">
                  <div className="text-xs font-semibold text-gray-600">Download on the</div>
                  <div className="text-lg font-bold leading-none">App Store</div>
                </div>
              </button>
              
              <button className="flex items-center bg-transparent border border-gray-600 text-white rounded-lg px-5 py-3 hover:bg-white/5 transition shadow-lg group">
                <FaGooglePlay className="text-2xl mr-3 ml-1 group-hover:scale-110 transition-transform" />
                <div className="text-left ml-1">
                  <div className="text-xs text-gray-400">GET IT ON</div>
                  <div className="text-lg font-bold leading-none">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Phone Mockup Side */}
          <div className="relative flex justify-center">
            {/* CSS Phone Frame */}
            <div className="relative w-[300px] h-[600px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-[0_0_50px_rgba(0,180,216,0.2)] overflow-hidden z-10">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20"></div>
              
              {/* Screen Content */}
              <div className="w-full h-full bg-brand-navy flex flex-col relative">
                {/* App Header */}
                <div className="bg-brand-light p-6 pt-12 flex justify-between items-center border-b border-gray-800">
                   <div className="flex items-center gap-2">
                      <FaShieldAlt className="text-brand-accent text-xl" />
                      <span className="font-bold text-white">OWP Security</span>
                   </div>
                   <div className="w-8 h-8 rounded-full bg-gray-700"></div>
                </div>

                {/* App Body */}
                <div className="p-4 space-y-4 flex-1 overflow-hidden">
                   {/* Alert Card */}
                   <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl animate-pulse">
                      <div className="flex items-start justify-between mb-2">
                         <div className="flex items-center text-red-500 font-bold">
                            <FaBell className="mr-2" /> {t('mobile.mockup.alert_title')}
                         </div>
                         <span className="text-xs text-gray-400">Just now</span>
                      </div>
                      <p className="text-white text-sm font-semibold">{t('mobile.mockup.alert_msg')}</p>
                      <div className="mt-3 flex gap-2">
                         <div className="bg-red-600 text-white text-xs px-3 py-1 rounded">{t('mobile.mockup.btn_block')}</div>
                         <div className="bg-gray-700 text-white text-xs px-3 py-1 rounded">{t('mobile.mockup.btn_investigate')}</div>
                      </div>
                   </div>

                   {/* Stats */}
                   <div className="grid grid-cols-2 gap-3">
                      <div className="bg-brand-light p-3 rounded-xl border border-gray-700">
                         <div className="text-gray-400 text-xs">{t('mobile.mockup.threats')}</div>
                         <div className="text-white font-bold text-xl">24</div>
                      </div>
                      <div className="bg-brand-light p-3 rounded-xl border border-gray-700">
                         <div className="text-gray-400 text-xs">{t('mobile.mockup.agents')}</div>
                         <div className="text-green-400 font-bold text-xl">{t('mobile.mockup.online')}</div>
                      </div>
                   </div>

                   {/* Recent Activity List */}
                   <div className="space-y-2 mt-2">
                      <p className="text-gray-500 text-xs uppercase font-bold">{t('mobile.mockup.recent')}</p>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-brand-light/50 p-3 rounded-lg flex items-center gap-3 border border-white/5">
                           <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                           <div className="flex-1">
                              <div className="h-2 bg-gray-700 rounded w-3/4 mb-1"></div>
                              <div className="h-1.5 bg-gray-800 rounded w-1/2"></div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                {/* App Navigation */}
                <div className="bg-brand-light p-4 flex justify-around text-gray-500 border-t border-gray-800">
                   <div className="text-brand-accent"><FaShieldAlt size={20} /></div>
                   <div><div className="w-5 h-5 rounded bg-gray-700"></div></div>
                   <div><div className="w-5 h-5 rounded bg-gray-700"></div></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;