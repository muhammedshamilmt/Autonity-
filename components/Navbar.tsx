import React from 'react';
import { Zap } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (page: 'home' | 'about' | 'integrations' | 'docs' | 'pricing' | 'features' | 'login' | 'signup') => void;
  currentPage?: 'home' | 'about' | 'integrations' | 'docs' | 'pricing' | 'features' | 'login' | 'signup';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage = 'home' }) => {
  
  const handleNavClick = (e: React.MouseEvent, page: 'home' | 'about' | 'integrations' | 'docs' | 'pricing' | 'features' | 'login' | 'signup') => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="flex items-center justify-between px-2 pl-6 pr-2 py-2 w-full max-w-4xl bg-[#111111]/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
        
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <div className="relative flex items-center justify-center w-6 h-6">
             <div className="absolute inset-0 bg-green-500 blur opacity-50 rounded-full group-hover:opacity-80 transition-opacity"></div>
             <Zap className="w-5 h-5 text-green-400 relative z-10 fill-green-400" />
          </div>
          <span className="font-semibold text-white tracking-tight text-lg">Autonity</span>
        </div>

        {/* Links - Hidden on Mobile, Visible on Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'features')}
            className={`transition-colors duration-200 ${currentPage === 'features' ? 'text-white' : 'hover:text-white'}`}
          >
            Features
          </a>
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'integrations')}
            className={`transition-colors duration-200 ${currentPage === 'integrations' ? 'text-white' : 'hover:text-white'}`}
          >
            Integrations
          </a>
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'about')}
            className={`transition-colors duration-200 ${currentPage === 'about' ? 'text-white' : 'hover:text-white'}`}
          >
            About
          </a>
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'docs')}
            className={`transition-colors duration-200 ${currentPage === 'docs' ? 'text-white' : 'hover:text-white'}`}
          >
            Docs
          </a>
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, 'pricing')}
            className={`transition-colors duration-200 ${currentPage === 'pricing' ? 'text-white' : 'hover:text-white'}`}
          >
            Pricing
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
           <a 
             href="#"
             onClick={(e) => handleNavClick(e, 'login')}
             className="hidden md:block text-sm font-medium text-zinc-400 hover:text-white transition-colors"
           >
              Log in
           </a>
           <button 
             onClick={(e) => handleNavClick(e, 'signup')}
             className="bg-[#1f1f1f] hover:bg-[#2a2a2a] text-white text-sm font-medium px-5 py-2.5 rounded-full border border-white/10 transition-all duration-200 shadow-inner"
           >
             Get Started
           </button>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;