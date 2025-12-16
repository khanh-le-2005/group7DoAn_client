import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaShieldAlt, FaBars, FaTimes, FaExternalLinkAlt, FaUserCircle, FaGlobe, FaChevronDown, FaCheck } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Navbar: React.FC = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    setIsLangDropdownOpen(false);
    setIsOpen(false); // Close mobile menu if open
  };

  const scrollToSection = (sectionId: string) => {
    setIsOpen(false);
    
    // If we are not on the home page, navigate there first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If already on home page, just scroll
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const currentLanguageLabel = i18n.language === 'vi' ? 'Tiếng Việt' : 'English';

  return (
    <nav className="bg-brand-navy/90 backdrop-blur-md fixed w-full z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <FaShieldAlt className="text-brand-accent text-2xl" />
            <span className="text-white font-bold text-xl tracking-wider">AVOS <span className="text-brand-blue font-light">SECURITY</span></span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              <Link to="/" className="hover:text-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium transition-colors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>{t('nav.home')}</Link>
              
              <button 
                onClick={() => scrollToSection('services')} 
                className="hover:text-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium transition-colors bg-transparent border-none cursor-pointer"
              >
                {t('nav.services')}
              </button>

              <button 
                onClick={() => scrollToSection('pricing')} 
                className="hover:text-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium transition-colors bg-transparent border-none cursor-pointer"
              >
                {t('nav.pricing')}
              </button>

              <button 
                onClick={() => scrollToSection('mobile-app')} 
                className="hover:text-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium transition-colors bg-transparent border-none cursor-pointer"
              >
                {t('nav.apps')}
              </button>
              
              <button 
                onClick={() => scrollToSection('contact')} 
                className="hover:text-brand-accent text-white px-3 py-2 rounded-md text-sm font-medium transition-colors bg-transparent border-none cursor-pointer"
              >
                {t('nav.contact')}
              </button>

              {isAuthenticated ? (
                <div className="flex items-center gap-4 ml-4">
                  <div className="flex items-center gap-2 text-gray-300">
                     <FaUserCircle className="text-xl" />
                     <span className="text-sm font-semibold">{user?.name}</span>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-red-400 text-sm font-medium transition-colors"
                  >
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-4">
                  <Link to="/login" className="text-white hover:text-brand-accent px-3 py-2 rounded-md text-sm font-medium">{t('nav.login')}</Link>
                  <Link to="/register" className="bg-brand-blue hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-bold transition-colors">{t('nav.register')}</Link>
                </div>
              )}

              {/* Language Dropdown - Moved to the end */}
              <div className="relative ml-4 pl-6 border-l border-gray-700">
                <button 
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm font-medium focus:outline-none px-3 py-2 rounded-md hover:bg-white/5"
                >
                  <FaGlobe />
                  <span>{currentLanguageLabel}</span>
                  <FaChevronDown className={`text-xs transition-transform duration-200 ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isLangDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-brand-light border border-gray-700 rounded-md shadow-xl py-1 z-50 animate-fadeIn">
                     <button
                        onClick={() => changeLanguage('vi')}
                        className={`flex items-center justify-between w-full text-left px-4 py-2 text-sm transition-colors ${i18n.language === 'vi' ? 'text-brand-accent bg-brand-navy/50 font-bold' : 'text-gray-300 hover:bg-brand-navy hover:text-white'}`}
                     >
                       <span>Tiếng Việt</span>
                       {i18n.language === 'vi' && <FaCheck className="text-xs" />}
                     </button>
                     <button
                        onClick={() => changeLanguage('en')}
                        className={`flex items-center justify-between w-full text-left px-4 py-2 text-sm transition-colors ${i18n.language === 'en' ? 'text-brand-accent bg-brand-navy/50 font-bold' : 'text-gray-300 hover:bg-brand-navy hover:text-white'}`}
                     >
                       <span>English</span>
                       {i18n.language === 'en' && <FaCheck className="text-xs" />}
                     </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-navy border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium">{t('nav.home')}</Link>
            
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium"
            >
              {t('nav.services')}
            </button>

            <button 
              onClick={() => scrollToSection('pricing')} 
              className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium"
            >
              {t('nav.pricing')}
            </button>

             <button 
              onClick={() => scrollToSection('mobile-app')} 
              className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium"
            >
              {t('nav.apps')}
            </button>

             <button 
              onClick={() => scrollToSection('contact')} 
              className="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium"
            >
              {t('nav.contact')}
            </button>
            
            <div className="border-t border-gray-700 pt-3 pb-1 px-3">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Ngôn ngữ / Language</p>
                <div className="flex flex-col space-y-1">
                    <button 
                      onClick={() => changeLanguage('vi')} 
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors ${i18n.language === 'vi' ? 'bg-brand-accent/10 text-brand-accent' : 'text-gray-300 hover:text-white hover:bg-gray-800'}`}
                    >
                      <span>Tiếng Việt</span>
                      {i18n.language === 'vi' && <FaCheck />}
                    </button>
                    <button 
                      onClick={() => changeLanguage('en')} 
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors ${i18n.language === 'en' ? 'bg-brand-accent/10 text-brand-accent' : 'text-gray-300 hover:text-white hover:bg-gray-800'}`}
                    >
                      <span>English</span>
                      {i18n.language === 'en' && <FaCheck />}
                    </button>
                </div>
            </div>

            {isAuthenticated ? (
              <div className="border-t border-gray-700 pt-4 mt-2">
                <div className="flex items-center px-3 mb-3">
                   <FaUserCircle className="text-gray-400 mr-2" />
                   <span className="text-white font-medium">{user?.name}</span>
                </div>
                <a href="https://monitor.owpsecurity.vn" target="_blank" rel="noreferrer" className="text-brand-accent block px-3 py-2 rounded-md text-base font-medium bg-brand-accent/10 mb-2">
                   <FaExternalLinkAlt className="inline mr-2" /> {t('nav.monitor')}
                </a>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-red-400 hover:text-red-300 block w-full text-left px-3 py-2 rounded-md text-base font-medium">{t('nav.logout')}</button>
              </div>
            ) : (
              <div className="border-t border-gray-700 pt-4 mt-2 grid grid-cols-2 gap-2 px-2">
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-center text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium border border-gray-600">{t('nav.login')}</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="text-center bg-brand-blue text-white block px-3 py-2 rounded-md text-base font-medium">{t('nav.register')}</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;