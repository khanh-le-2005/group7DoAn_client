import React from 'react';
import { FaSearch, FaBug, FaExclamationTriangle, FaNetworkWired, FaChartBar, FaFileCode } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const FeaturesSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-brand-light py-16 relative overflow-hidden scroll-mt-20" id="services">
      <div className="absolute inset-0 circuit-bg opacity-10"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase">
          {t('features.title_1')}
        </h2>
        <h2 className="text-3xl md:text-5xl font-bold text-brand-blue mb-12 uppercase">
          {t('features.title_2')}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
           {[
             { icon: <FaSearch />, title: t('features.asset_discovery.title'), desc: t('features.asset_discovery.desc') },
             { icon: <FaBug />, title: t('features.vuln_assessment.title'), desc: t('features.vuln_assessment.desc') },
             { icon: <FaExclamationTriangle />, title: t('features.intrusion_detection.title'), desc: t('features.intrusion_detection.desc') },
             { icon: <FaNetworkWired />, title: t('features.behavior_monitoring.title'), desc: t('features.behavior_monitoring.desc') },
             { icon: <FaChartBar />, title: t('features.siem.title'), desc: t('features.siem.desc') },
             { icon: <FaFileCode />, title: t('features.file_integrity.title'), desc: t('features.file_integrity.desc') },
           ].map((item, index) => (
             <div key={index} className="bg-brand-navy p-6 border border-brand-blue/20 rounded-lg hover:border-brand-accent/50 transition-all hover:-translate-y-1 group">
               <div className="text-brand-accent text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
                 {item.icon}
               </div>
               <h3 className="text-white font-bold text-lg uppercase mb-2">{item.title}</h3>
               <p className="text-gray-400 text-sm">{item.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;