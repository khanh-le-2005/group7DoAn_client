import React from 'react';
import { useTranslation } from 'react-i18next';

const TechIntroSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-brand-navy py-16 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wider">{t('tech_intro.title')}</h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto mt-4"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
           <div className="bg-brand-light p-8 rounded-lg border-l-4 border-brand-accent shadow-lg hover:bg-brand-light/80 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                 <span className="text-brand-accent mr-3">{t('tech_intro.ossim.title')}</span>
              </h3>
              <p className="text-gray-400 mb-4 text-justify">
                {t('tech_intro.ossim.desc')}
              </p>
              <ul className="list-disc list-inside text-gray-500 text-sm space-y-1">
                 <li>{t('tech_intro.ossim.list.asset')}</li>
                 <li>{t('tech_intro.ossim.list.vuln')}</li>
                 <li>{t('tech_intro.ossim.list.threat')}</li>
                 <li>{t('tech_intro.ossim.list.siem')}</li>
              </ul>
           </div>
           
           <div className="bg-brand-light p-8 rounded-lg border-l-4 border-brand-blue shadow-lg hover:bg-brand-light/80 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
                 <span className="text-brand-blue mr-3">{t('tech_intro.ossec.title')}</span>
              </h3>
              <p className="text-gray-400 mb-4 text-justify">
                {t('tech_intro.ossec.desc')}
              </p>
               <ul className="list-disc list-inside text-gray-500 text-sm space-y-1">
                 <li>{t('tech_intro.ossec.list.log')}</li>
                 <li>{t('tech_intro.ossec.list.integrity')}</li>
                 <li>{t('tech_intro.ossec.list.rootkit')}</li>
                 <li>{t('tech_intro.ossec.list.response')}</li>
              </ul>
           </div>
        </div>
      </div>
    </section>
  );
};

export default TechIntroSection;