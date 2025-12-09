import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Integrations: React.FC = () => {
  return (
    <section className="bg-black py-24 md:py-32 relative z-20">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tight">
            Connected to What Matters Most
          </h2>
          <p className="text-lg text-zinc-400 leading-relaxed">
            Plug into your favorite tools in minutes. No complex setup, <br className="hidden md:block"/>
            just smooth workflows from day one.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          
          {/* Card 1: Communication (Detailed) */}
          <div className="group relative h-[320px] bg-[#0C0C0C] rounded-[32px] border border-white/5 p-6 flex flex-col justify-between hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-green-900/10">
            
            {/* Category Label */}
            <div className="flex justify-center">
              <span className="text-xs font-medium text-zinc-500 tracking-wide">Communication</span>
            </div>

            {/* Content Middle */}
            <div className="flex flex-col items-center text-center">
              {/* Logo: Clandestine */}
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-8 h-8 relative">
                    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                       <path d="M20 0V40M0 20H40" stroke="#22c55e" strokeWidth="8" />
                    </svg>
                 </div>
                 <span className="text-2xl font-semibold text-white tracking-tight">Clandestine</span>
              </div>
              
              <p className="text-zinc-400 leading-relaxed text-sm px-2">
                 Receive updates, trigger workflows, and collaborate instantly, without leaving your workspace.
              </p>
            </div>

            {/* Bottom Link */}
            <div className="flex justify-center">
               <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Learn more <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
               </a>
            </div>
          </div>

          {/* Card 2: File Management (Minimal) */}
          <div className="group relative h-[320px] bg-[#0C0C0C] rounded-[32px] border border-white/5 p-6 flex flex-col hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-900/10">
             
            {/* Category Label */}
            <div className="flex justify-center w-full mb-auto">
              <span className="text-xs font-medium text-zinc-500 tracking-wide">File Management</span>
            </div>

            {/* Center Logo: Visionwork */}
            <div className="flex items-center justify-center gap-3 mb-auto transform translate-y-2">
                 <div className="w-8 h-8 relative flex items-center justify-center">
                    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                       <path d="M10 30L20 10L30 30" stroke="#6366f1" strokeWidth="0" fill="#6366f1" />
                       <path d="M0 10H15L10 30H0V10Z" fill="#3b82f6" />
                    </svg>
                 </div>
                 <span className="text-2xl font-semibold text-white tracking-tight">Visionwork</span>
            </div>

            {/* Bottom Link */}
            <div className="flex justify-center w-full mt-auto">
               <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Learn more <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
               </a>
            </div>
          </div>

          {/* Card 3: Scheduling (Minimal) */}
          <div className="group relative h-[320px] bg-[#0C0C0C] rounded-[32px] border border-white/5 p-6 flex flex-col hover:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-yellow-900/10">
             
             {/* Category Label */}
            <div className="flex justify-center w-full mb-auto">
              <span className="text-xs font-medium text-zinc-500 tracking-wide">Scheduling</span>
            </div>

            {/* Center Logo: Leapyear */}
            <div className="flex items-center justify-center gap-3 mb-auto transform translate-y-2">
                 <div className="w-8 h-8 relative flex items-center justify-center">
                    <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                       <path d="M5 5H25V12H12V35H5V5Z" fill="#eab308" />
                       <path d="M25 5L35 15V25L25 15V5Z" fill="#ca8a04" opacity="0.8" />
                    </svg>
                 </div>
                 <span className="text-2xl font-semibold text-white tracking-tight">Leapyear</span>
            </div>

            {/* Bottom Link */}
            <div className="flex justify-center w-full mt-auto">
               <a href="#" className="flex items-center gap-1.5 text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                  Learn more <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
               </a>
            </div>
          </div>

        </div>

        {/* Footer Action */}
        <div className="flex justify-center">
           <button className="px-6 py-3 rounded-full bg-[#1f1f1f] border border-white/5 text-sm font-medium text-zinc-300 hover:text-white hover:bg-[#2a2a2a] transition-all duration-200">
             View all integrations
           </button>
        </div>

      </div>
    </section>
  );
};

export default Integrations;