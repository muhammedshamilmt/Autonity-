import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoTicker from './components/LogoTicker';
import Features from './components/Features';
import ProductShowcase from './components/ProductShowcase';
import BentoGrid from './components/BentoGrid';
import Integrations from './components/Integrations';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import IntegrationsPage from './components/IntegrationsPage';
import DocsPage from './components/DocsPage';
import PricingPage from './components/PricingPage';
import FeaturesPage from './components/FeaturesPage';
import ContactPage from './components/ContactPage';
import ChangelogPage from './components/ChangelogPage';
import NotFoundPage from './components/NotFoundPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'integrations' | 'docs' | 'pricing' | 'features' | 'contact' | 'changelog' | '404' | 'login' | 'signup'>('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'features':
        return <FeaturesPage />;
      case 'about':
        return <AboutPage />;
      case 'integrations':
        return <IntegrationsPage />;
      case 'docs':
        return <DocsPage />;
      case 'pricing':
        return <PricingPage />;
      case 'contact':
        return <ContactPage />;
      case 'changelog':
        return <ChangelogPage />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;
      case 'signup':
        return <SignupPage onNavigate={setCurrentPage} />;
      case '404':
        return <NotFoundPage onGoHome={() => setCurrentPage('home')} />;
      default:
        return (
          <>
            <Hero />
            <LogoTicker />
            <Features />
            <ProductShowcase />
            <BentoGrid />
            <Testimonials />
            <Integrations />
          </>
        );
    }
  };

  // Pages where the main Navbar should be hidden to reduce distraction
  const hideNavbar = ['404', 'login', 'signup'].includes(currentPage);
  
  // Pages where the Footer should be hidden
  const hideFooter = ['docs', '404', 'login', 'signup'].includes(currentPage);

  return (
    <div className="min-h-screen w-full relative bg-[#000000] text-white selection:bg-green-500/30 overflow-x-hidden">
      
      {/* 1. Global Gradient - Subtle deep green bottom glow */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900/10 via-[#000000] to-[#000000]"></div>

      {/* 2. Noise Texture - Reduced opacity for cleaner look */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.15] mix-blend-overlay" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }}></div>

      {/* Navbar Logic */}
      {!hideNavbar && <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />}
      
      <main className="relative z-10 min-h-screen flex flex-col">
        {renderContent()}
        
        {/* Footer Logic:
            - Visible on most pages.
            - Hidden on 'docs', '404', 'login', 'signup'
        */}
        {currentPage === 'home' && <CallToAction />}
        {!hideFooter && <Footer onNavigate={setCurrentPage} />}
      </main>

    </div>
  );
}