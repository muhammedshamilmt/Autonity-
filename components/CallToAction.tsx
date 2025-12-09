import React from 'react';
import { RotateCw } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="bg-black py-24 relative z-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Main Card */}
        <div className="relative rounded-[48px] bg-[#0C0C0C] border border-white/5 overflow-hidden px-6 py-24 md:px-20 md:py-32 text-center group">
          
          {/* --- Background Curves (The Green Glows) --- */}
          {/* These elements simulate the curved "brackets" of light seen in the reference image */}
          
          {/* Left Curve Element: A vertical ellipse positioned off-canvas to create a curved edge glow */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-[40px] w-[120px] h-[80%] bg-green-500 rounded-[100%] blur-[70px] opacity-40 mix-blend-screen pointer-events-none group-hover:opacity-60 transition-opacity duration-700"></div>
          
          {/* Right Curve Element */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-[40px] w-[120px] h-[80%] bg-green-500 rounded-[100%] blur-[70px] opacity-40 mix-blend-screen pointer-events-none group-hover:opacity-60 transition-opacity duration-700"></div>

          {/* Internal Texture/Highlight for subtle depth */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.03),transparent_70%)] pointer-events-none"></div>


          {/* --- Content --- */}

          {/* Top Icon */}
          <div className="flex justify-center mb-10 relative z-10">
            <div className="w-16 h-16 rounded-full bg-[#151515] border border-white/10 flex items-center justify-center relative shadow-2xl group-hover:scale-105 transition-transform duration-300">
               <div className="absolute inset-0 bg-green-500/10 rounded-full animate-pulse-slow"></div>
               <RotateCw className="w-7 h-7 text-green-500 relative z-10" />
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium text-white mb-8 tracking-tight leading-[1.1] relative z-10">
            Ready to Move Faster?
          </h2>

          {/* Subheadline */}
          <p className="text-lg text-zinc-400 mb-12 max-w-xl mx-auto leading-relaxed relative z-10">
            Get started in minutes and experience the difference of <br className="hidden md:block"/>
            smarter workflows, no friction, no fluff.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
             <button className="px-8 py-3.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_-5px_rgba(22,163,74,0.4)] hover:shadow-[0_0_30px_-5px_rgba(22,163,74,0.6)] min-w-[140px]">
               Get Started
             </button>
             <button className="px-8 py-3.5 bg-[#1f1f1f] hover:bg-[#2a2a2a] border border-white/5 text-zinc-300 hover:text-white font-medium rounded-full transition-all duration-300 min-w-[140px]">
               Learn More
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CallToAction;