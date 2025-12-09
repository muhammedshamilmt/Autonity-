import React from 'react';
import { Triangle, Circle, Command, Aperture, Activity, Zap, Layers } from 'lucide-react';

const LogoTicker: React.FC = () => {
  const logos = [
    { name: 'AlphaWave', icon: Activity },
    { name: 'Boltshift', icon: Zap },
    { name: 'Clandestine', icon: Command },
    { name: 'ContrastAI', icon: Circle },
    { name: 'Leapyear', icon: Triangle },
    { name: 'LightSpeed', icon: Aperture },
    { name: 'StackFlow', icon: Layers },
  ];

  return (
    <div className="w-full relative z-20 py-12 border-t border-white/5 bg-[#020202] overflow-hidden">
      <div className="container mx-auto px-4">
        
        <div className="flex relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-16 pr-16 animate-marquee flex-nowrap">
            {/* First set of logos */}
            {logos.map((logo, index) => (
              <div key={`l1-${index}`} className="flex items-center gap-2 group cursor-default shrink-0">
                <logo.icon className="w-6 h-6 text-zinc-400 group-hover:text-green-400 transition-colors duration-300" strokeWidth={2} />
                <span className="text-lg font-semibold text-zinc-400 group-hover:text-white transition-colors duration-300 tracking-tight font-sans">
                  {logo.name}
                </span>
              </div>
            ))}
            
            {/* Second set of logos for seamless loop */}
            {logos.map((logo, index) => (
              <div key={`l2-${index}`} className="flex items-center gap-2 group cursor-default shrink-0">
                <logo.icon className="w-6 h-6 text-zinc-400 group-hover:text-green-400 transition-colors duration-300" strokeWidth={2} />
                <span className="text-lg font-semibold text-zinc-400 group-hover:text-white transition-colors duration-300 tracking-tight font-sans">
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default LogoTicker;