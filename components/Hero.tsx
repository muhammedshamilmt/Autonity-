import React from 'react';
import { Zap } from 'lucide-react';

const Hero: React.FC = () => {
  // Generate random stars for the background
  const stars = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() > 0.7 ? 'h-1 w-1' : 'h-0.5 w-0.5',
    delay: `${Math.random() * 3}s`,
    duration: `${Math.random() * 3 + 2}s`, 
    opacity: Math.random() * 0.5 + 0.3,
    floatDuration: `${Math.random() * 10 + 15}s`, // 15-25s float duration
    floatDelay: `${Math.random() * 10}s`
  }));

  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-40 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
      
      {/* --- Background Elements --- */}
      
      {/* 1. Star Field with Float */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {stars.map((star) => (
          <div 
            key={star.id}
            className="absolute animate-float"
            style={{ 
               top: star.top, 
               left: star.left,
               animationDuration: star.floatDuration,
               animationDelay: star.floatDelay
            }}
          >
             <div 
               className={`bg-white rounded-full animate-twinkle ${star.size}`}
               style={{ 
                 opacity: star.opacity,
                 animationDuration: star.duration,
                 animationDelay: star.delay
               }}
             ></div>
          </div>
        ))}
      </div>

      {/* 2. The Planet/Horizon Curve */}
      <div className="absolute top-[60%] sm:top-[55%] left-1/2 -translate-x-1/2 w-[200%] md:w-[130%] aspect-square rounded-[100%] z-0 pointer-events-none planet-curve transition-all duration-1000"></div>

      {/* 3. Atmospheric Glow (Behind text) */}
      <div className="absolute top-[25%] left-1/2 -translate-x-1/2 w-[80%] md:w-[600px] h-[300px] bg-green-500/15 blur-[120px] rounded-full pointer-events-none z-0 mix-blend-screen animate-pulse-slow"></div>
      
      {/* 4. Second lighter glow for the "sunrise" effect right at the edge of the curve */}
      <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-[40%] h-[100px] bg-green-400/20 blur-[80px] rounded-full pointer-events-none z-0"></div>


      {/* --- Content --- */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center max-w-4xl">
        
        {/* Tag Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 animate-fade-in-up hover:border-green-500/30 transition-colors duration-300">
          <Zap className="w-3.5 h-3.5 text-green-400 fill-green-400" />
          <span className="text-xs md:text-sm font-medium text-zinc-300">Automate Your Processes</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-white mb-6 leading-[1.05] animate-fade-in-up drop-shadow-2xl" style={{ animationDelay: '0.1s' }}>
          AI Workflow Automation
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Say goodbye to manual tasks and embrace smarter, more efficient workflows in one platform.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          
          {/* Primary Green Button */}
          <button className="group relative px-8 py-3.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_-5px_rgba(22,163,74,0.5)] hover:shadow-[0_0_30px_-5px_rgba(22,163,74,0.7)] overflow-hidden ring-1 ring-white/20 ring-inset">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span className="relative z-10">Get Started</span>
          </button>

          {/* Secondary Glass Button */}
          <button className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 hover:text-white font-medium rounded-full transition-all duration-300 backdrop-blur-sm">
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;