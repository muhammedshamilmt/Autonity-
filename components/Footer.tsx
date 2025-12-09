import React from 'react';
import { Zap } from 'lucide-react';

interface FooterProps {
  onNavigate?: (page: any) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  
  const handleNav = (e: React.MouseEvent, page: string) => {
     e.preventDefault();
     if (onNavigate) {
        onNavigate(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
     }
  };

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5 relative z-20 overflow-hidden">
      <div className="container mx-auto px-4">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-24 max-w-6xl mx-auto">
           
           {/* Brand Column */}
           <div className="col-span-1 md:col-span-1 pr-4">
              <div 
                  className="flex items-center gap-2 mb-6 group cursor-pointer" 
                  onClick={(e) => handleNav(e, 'home')}
              >
                 <div className="relative flex items-center justify-center w-6 h-6">
                     <div className="absolute inset-0 bg-green-500 blur opacity-40 rounded-full group-hover:opacity-60 transition-opacity"></div>
                     <Zap className="w-5 h-5 text-green-500 relative z-10 fill-green-500" />
                 </div>
                 <span className="font-semibold text-white text-lg tracking-tight">Autonity</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed">
                 We make work feel less like work by combining clean design, real automation, and intuitive tools that simply work together.
              </p>
           </div>

           {/* Links: Company */}
           <div className="col-span-1 md:pl-8">
              <h4 className="font-medium text-white mb-6 text-sm">Company</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                 <li><a href="#" onClick={(e) => handleNav(e, 'about')} className="hover:text-green-400 transition-colors">About</a></li>
                 <li><a href="#" onClick={(e) => handleNav(e, 'contact')} className="hover:text-green-400 transition-colors">Contact</a></li>
                 <li><a href="#" onClick={(e) => handleNav(e, '404')} className="hover:text-green-400 transition-colors">404 Demo</a></li>
              </ul>
           </div>

           {/* Links: Information */}
           <div className="col-span-1">
              <h4 className="font-medium text-white mb-6 text-sm">Information</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                 <li><a href="#" onClick={(e) => handleNav(e, 'pricing')} className="hover:text-green-400 transition-colors">Pricing</a></li>
                 <li><a href="#" onClick={(e) => handleNav(e, 'integrations')} className="hover:text-green-400 transition-colors">Integrations</a></li>
                 <li><a href="#" onClick={(e) => handleNav(e, 'changelog')} className="hover:text-green-400 transition-colors">Changelog</a></li>
                 <li><a href="#" onClick={(e) => handleNav(e, 'docs')} className="hover:text-green-400 transition-colors">Docs</a></li>
              </ul>
           </div>

           {/* Links: Socials */}
           <div className="col-span-1">
              <h4 className="font-medium text-white mb-6 text-sm">Our Socials</h4>
              <ul className="space-y-4 text-sm text-zinc-500">
                 <li><a href="#" className="hover:text-green-400 transition-colors">LinkedIn</a></li>
                 <li><a href="#" className="hover:text-green-400 transition-colors">Youtube</a></li>
                 <li><a href="#" className="hover:text-green-400 transition-colors">Twitter (X)</a></li>
              </ul>
           </div>
        </div>

        {/* Copyright & Bottom Line */}
        <div className="max-w-6xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-4 text-center">
           <p className="text-zinc-600 text-xs">
              © 2025 Autonity, all rights reserved.
           </p>
        </div>
      </div>
      
      {/* Bottom Glow Line - Matches the image's very bottom edge effect */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-40 shadow-[0_0_20px_rgba(34,197,94,1)]"></div>
    </footer>
  );
};

export default Footer;