import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Footer from './components/Footer';
import CallToAction from './components/CallToAction';

// Pages
import About from './pages/About';
import Integrations from './pages/Integrations';
import Docs from './pages/Docs';
import Pricing from './pages/Pricing';
import Features from './pages/Features';
import Contact from './pages/Contact';
import Changelog from './pages/Changelog';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'integrations' | 'docs' | 'pricing' | 'features' | 'contact' | 'changelog' | '404' | 'login' | 'signup'>('home');

  const renderContent = () => {
    switch (currentPage) {
      case 'features':
        return <Features />;
      case 'about':
        return <About />;
      case 'integrations':
        return <Integrations />;
      case 'docs':
        return <Docs />;
      case 'pricing':
        return <Pricing />;
      case 'contact':
        return <Contact />;
      case 'changelog':
        return <Changelog />;
      case 'login':
        return <Login onNavigate={setCurrentPage} />;
      case 'signup':
        return <Signup onNavigate={setCurrentPage} />;
      case '404':
        return <NotFound onGoHome={() => setCurrentPage('home')} />;
      default:
        return <Landing />;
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