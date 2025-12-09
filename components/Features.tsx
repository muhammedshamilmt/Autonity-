import React from 'react';
import { Users, Database, Layout, PieChart } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section className="bg-black py-24 relative z-20">
      <div className="container mx-auto px-4">
        
        {/* Main Card Container */}
        <div className="relative rounded-[40px] bg-[#0A0A0A] border border-white/5 overflow-hidden p-8 md:p-20 group">
          
          {/* Abstract Background Graphic (Top Left Watermark) */}
          <div className="absolute top-0 left-0 w-[600px] h-[600px] -translate-x-1/3 -translate-y-1/3 opacity-[0.03] pointer-events-none transition-opacity duration-700 group-hover:opacity-[0.06]">
             <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white">
                <circle cx="200" cy="200" r="100" stroke="currentColor" strokeWidth="40" strokeLinecap="round" strokeDasharray="100 200" className="animate-[spin_20s_linear_infinite]" />
                <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="40" opacity="0.5" />
                <path d="M200 0 V400 M0 200 H400" stroke="currentColor" strokeWidth="1" opacity="0.2" />
             </svg>
          </div>

          {/* Header Content */}
          <div className="relative z-10 flex flex-col md:flex-row md:justify-end mb-24">
             <div className="max-w-2xl text-left md:text-right">
                <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tight leading-[1.1]">
                  Built to Move You <br />
                  <span className="">Forward and Beyond</span>
                </h2>
                <p className="text-zinc-500 text-lg leading-relaxed max-w-lg md:ml-auto">
                  Experience clear outcomes with tools designed to streamline your process and accelerate results.
                </p>
             </div>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 relative z-10">
             
             {/* Feature 1 */}
             <div className="flex flex-col gap-6 group/item">
                <div className="w-14 h-14 bg-gradient-to-br from-green-800 to-green-950 rounded-xl flex items-center justify-center border border-green-800/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover/item:scale-105 transition-transform duration-300">
                   <Users className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                   <h3 className="text-xl font-medium text-white mb-3">Real-Time Collaboration</h3>
                   <p className="text-zinc-400 leading-relaxed text-[15px]">
                     Work together seamlessly without delays. <br className="hidden lg:block"/> Keep everyone aligned with shared progress.
                   </p>
                </div>
             </div>

             {/* Feature 2 */}
             <div className="flex flex-col gap-6 group/item">
                <div className="w-14 h-14 bg-gradient-to-br from-green-800 to-green-950 rounded-xl flex items-center justify-center border border-green-800/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover/item:scale-105 transition-transform duration-300">
                   <Database className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                   <h3 className="text-xl font-medium text-white mb-3">Built-in AI to Help You</h3>
                   <p className="text-zinc-400 leading-relaxed text-[15px]">
                     Automate repetitive work and let AI handle the details so you can focus on what truly matters.
                   </p>
                </div>
             </div>

             {/* Feature 3 */}
             <div className="flex flex-col gap-6 group/item">
                <div className="w-14 h-14 bg-gradient-to-br from-green-800 to-green-950 rounded-xl flex items-center justify-center border border-green-800/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover/item:scale-105 transition-transform duration-300">
                   <Layout className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                   <h3 className="text-xl font-medium text-white mb-3">Customizable Tools</h3>
                   <p className="text-zinc-400 leading-relaxed text-[15px]">
                     Easily adapt every workflow, field, and view to match your team's unique process.
                   </p>
                </div>
             </div>

             {/* Feature 4 */}
             <div className="flex flex-col gap-6 group/item">
                <div className="w-14 h-14 bg-gradient-to-br from-green-800 to-green-950 rounded-xl flex items-center justify-center border border-green-800/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover/item:scale-105 transition-transform duration-300">
                   <PieChart className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <div>
                   <h3 className="text-xl font-medium text-white mb-3">Data-Driven Suggestions</h3>
                   <p className="text-zinc-400 leading-relaxed text-[15px]">
                     Get intelligent recommendations based on your team's activity, so you can move faster.
                   </p>
                </div>
             </div>

          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Features;