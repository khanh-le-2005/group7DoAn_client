import React from 'react';
import HeroSection from '../components/HeroSection';
import TechIntroSection from '../components/TechIntroSection';
import FeaturesSection from '../components/FeaturesSection';
import TeamSection from '../components/TeamSection';
import ContactSection from '../components/ContactSection';
import CTASection from '../components/CTASection';
import MobileAppSection from '../components/MobileAppSection';
import PricingSection from '../components/PricingSection';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-navy text-white font-sans overflow-x-hidden">
      {/* Hero Slider Section */}
      <HeroSection />

      {/* Tech Intro Section */}
      <TechIntroSection />

      {/* Main Offer Section */}
      <FeaturesSection />

      {/* Mobile Application Download Section */}
      <MobileAppSection />

      {/* Team Section */}
      <TeamSection />

      {/* Pricing Section */}
      <PricingSection />

      {/* Contact Section Component */}
      <ContactSection />

      {/* Bottom Call to Action / Warning */}
      <CTASection />
    </div>
  );
};

export default LandingPage;