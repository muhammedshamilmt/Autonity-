import React from 'react';
import { Globe, Smartphone, Zap, Code, Shield, Cpu, Activity, Server, ToggleRight, GitBranch } from 'lucide-react';

const BentoGrid: React.FC = () => {
  return (
    <section className="bg-black py-24 relative z-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Section Header */}
        <div className="mb-20 max-w-3xl">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-6">
              <span className="text-xs font-medium text-zinc-300">System Capabilities</span>
           </div>
           <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tight leading-[1.1]">
             Everything You Need <br />
             to Scale Without Limits
           </h2>
           <p className="text-lg text-zinc-400 leading-relaxed max-w-xl">
             A complete toolkit designed for power users, bringing together automation, security, and global performance in one grid.
           </p>
        </div>

        {/* Grid Layout - Expanded to cover new rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[360px]">

          {/* Card 1: Main Feature (Span 2 cols) - Global Network */}
          <div className="md:col-span-2 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 md:p-10 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col justify-between">
             
             {/* Background Map Effect */}
             <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none">
                {/* Dot Grid Pattern */}
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    maskImage: 'radial-gradient(circle at 80% 40%, black 0%, transparent 70%)'
                }}></div>
                
                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                   <path d="M 70% 30% Q 60% 50% 40% 60%" fill="none" stroke="url(#gradientLine)" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="6 6" className="animate-[dash_10s_linear_infinite]" />
                   <path d="M 70% 30% Q 80% 60% 60% 80%" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
                   <defs>
                      <linearGradient id="gradientLine" x1="0%" y1="0%" x2="100%" y2="0%">
                         <stop offset="0%" stopColor="rgba(34,197,94,0)" />
                         <stop offset="50%" stopColor="rgba(34,197,94,0.5)" />
                         <stop offset="100%" stopColor="rgba(34,197,94,0)" />
                      </linearGradient>
                   </defs>
                </svg>

                {/* Pulsing Nodes */}
                <div className="absolute top-[30%] right-[30%] w-3 h-3 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.8)] z-10">
                    <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                </div>
                <div className="absolute top-[60%] right-[60%] w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
                <div className="absolute top-[40%] right-[10%] w-1.5 h-1.5 bg-zinc-600 rounded-full"></div>
             </div>

             <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                   <Globe className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-white mb-2">Global Edge Network</h3>
                <p className="text-zinc-400 max-w-sm text-sm md:text-base leading-relaxed">
                   Deploy your workflows to 35+ regions worldwide for sub-50ms latency, ensuring your automation runs close to your data.
                </p>
             </div>
             
             {/* Stats Footer */}
             <div className="relative z-10 flex items-center gap-6 mt-8 border-t border-white/5 pt-6">
                <div className="flex flex-col">
                   <span className="text-xs text-zinc-500 font-mono mb-1">REGIONS</span>
                   <span className="text-lg font-medium text-white">35+</span>
                </div>
                <div className="w-px h-8 bg-white/10"></div>
                <div className="flex flex-col">
                   <span className="text-xs text-zinc-500 font-mono mb-1">UPTIME</span>
                   <span className="text-lg font-medium text-green-400">99.99%</span>
                </div>
                
                <div className="ml-auto flex items-center gap-2 text-xs font-mono text-green-400 bg-green-500/10 px-3 py-1.5 rounded-full border border-green-500/20 shadow-[0_0_10px_-3px_rgba(34,197,94,0.3)]">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
                   OPERATIONAL
                </div>
             </div>
          </div>

          {/* Card 2: Vertical (Row span 2) - Mobile/Notifications */}
          <div className="md:row-span-2 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col">
             
             {/* Header */}
             <div className="relative z-10 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                   <Smartphone className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-medium text-white mb-2">Command Center</h3>
                <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                   Monitor and control your entire stack from anywhere with our native mobile app.
                </p>
             </div>

             {/* Visual - Mobile Mockup */}
             <div className="relative flex-1 w-full flex justify-center overflow-hidden">
                <div className="w-[260px] bg-[#050505] border border-white/10 rounded-t-[40px] shadow-2xl relative top-8 group-hover:top-4 transition-all duration-500 ring-1 ring-white/5">
                   
                   {/* Notch */}
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-b-xl border-b border-l border-r border-zinc-800 z-20"></div>
                   
                   {/* Screen Glow */}
                   <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-green-900/10 to-transparent pointer-events-none rounded-t-[40px]"></div>

                   {/* Screen Content */}
                   <div className="p-6 pt-12 space-y-4">
                      
                      <div className="flex justify-between items-end mb-4">
                          <span className="text-xl font-medium text-white">Good Morning</span>
                          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/5"></div>
                      </div>

                      {/* Notification Item 1 - Active */}
                      <div className="bg-zinc-900/80 border border-green-500/20 p-4 rounded-2xl flex items-start gap-3 backdrop-blur-md shadow-lg transform transition-transform group-hover:scale-105 duration-300">
                         <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center shrink-0 border border-green-500/10">
                            <Zap className="w-5 h-5 text-green-400" />
                         </div>
                         <div>
                            <div className="text-xs font-medium text-green-400 mb-0.5">Workflow Completed</div>
                            <div className="text-[10px] text-zinc-500 font-mono mb-2">just now</div>
                            <div className="h-1.5 w-24 bg-zinc-800 rounded-full mb-1"></div>
                            <div className="h-1.5 w-16 bg-zinc-800 rounded-full"></div>
                         </div>
                      </div>
                      
                      {/* Notification Item 2 */}
                      <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-2xl flex items-start gap-3 backdrop-blur-md opacity-60">
                         <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                            <Cpu className="w-5 h-5 text-blue-500" />
                         </div>
                         <div>
                            <div className="text-xs font-medium text-blue-400 mb-0.5">Server Update</div>
                            <div className="text-[10px] text-zinc-600 font-mono mb-2">2m ago</div>
                            <div className="h-1.5 w-28 bg-zinc-800 rounded-full mb-1"></div>
                            <div className="h-1.5 w-20 bg-zinc-800 rounded-full"></div>
                         </div>
                      </div>

                      {/* Notification Item 3 */}
                      <div className="bg-zinc-900/40 border border-white/5 p-4 rounded-2xl flex items-start gap-3 backdrop-blur-md opacity-40">
                         <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                            <Code className="w-5 h-5 text-purple-500" />
                         </div>
                         <div>
                            <div className="text-xs font-medium text-purple-400 mb-0.5">API Usage Alert</div>
                            <div className="text-[10px] text-zinc-600 font-mono mb-2">1h ago</div>
                            <div className="h-1.5 w-20 bg-zinc-800 rounded-full mb-1"></div>
                         </div>
                      </div>

                      {/* Bottom Fade */}
                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent z-10 rounded-b-[32px]"></div>
                   </div>
                </div>
             </div>
          </div>

          {/* Card 3: Security - Scanning Effect */}
          <div className="rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col">
             <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                <Shield className="w-32 h-32 text-green-900/20" />
             </div>
             
             {/* Scanning Line */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent h-[50%] -translate-y-[150%] group-hover:translate-y-[200%] transition-transform duration-[2s] ease-in-out pointer-events-none"></div>
             
             <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                   <Shield className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Enterprise Security</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                   SOC2 Type II certified with end-to-end encryption for all data at rest and in transit.
                </p>

                <div className="flex items-center gap-3">
                    <div className="px-3 py-1 rounded-md bg-zinc-900 border border-white/5 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-[10px] text-zinc-300 font-mono tracking-wider">ENCRYPTED</span>
                    </div>
                    <div className="px-3 py-1 rounded-md bg-zinc-900 border border-white/5 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-[10px] text-zinc-300 font-mono tracking-wider">SOC2</span>
                    </div>
                </div>
             </div>
          </div>

          {/* Card 4: API / Developer - Terminal Effect */}
          <div className="rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col">
             
             {/* Animated Code Background */}
             <div className="absolute inset-0 bg-[#0A0A0A]">
                 <div className="absolute top-0 left-0 w-full p-3 border-b border-white/5 flex items-center gap-2">
                     <div className="w-3 h-3 rounded-full bg-red-500/20"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500/20"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500/20"></div>
                 </div>
                 <div className="p-4 pt-16 font-mono text-[11px] leading-relaxed opacity-60">
                     <div className="flex gap-2"><span className="text-purple-400">const</span> <span className="text-blue-400">client</span> = <span className="text-yellow-300">new</span> <span className="text-green-300">Autonity</span>();</div>
                     <div className="flex gap-2 mt-1"><span className="text-purple-400">await</span> client.<span className="text-blue-300">connect</span>({'{'}</div>
                     <div className="pl-4 text-zinc-400">apiKey: <span className="text-orange-300">process.env.KEY</span></div>
                     <div>{'}'});</div>
                     <div className="flex gap-2 mt-4 text-zinc-500"><span className="text-green-400">➜</span> <span className="animate-pulse">_</span></div>
                 </div>
             </div>
             
             {/* Gradient Overlay to make text readable */}
             <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/90 to-transparent"></div>

             <div className="relative z-10 mt-auto">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                   <Code className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Developer First API</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                   Extensible GraphQL API that lets you build custom integrations on top of our platform.
                </p>
             </div>
          </div>

          {/* Card 5: Analytics (Span 2) */}
          <div className="md:col-span-2 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col justify-between">
              
              {/* Background Chart Visual */}
              <div className="absolute right-0 bottom-0 top-0 w-2/3 opacity-30 group-hover:opacity-50 transition-opacity">
                 <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
                    <defs>
                       <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="rgba(34,197,94,0.2)" />
                          <stop offset="100%" stopColor="rgba(34,197,94,0)" />
                       </linearGradient>
                    </defs>
                    <path d="M0 150 C 50 140, 100 100, 150 120 S 250 50, 300 80 S 350 20, 400 40 V 200 H 0 Z" fill="url(#chartGradient)" />
                    <path d="M0 150 C 50 140, 100 100, 150 120 S 250 50, 300 80 S 350 20, 400 40" fill="none" stroke="#22c55e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
                 </svg>
              </div>

              <div className="relative z-10 max-w-sm">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 shadow-inner">
                    <Activity className="w-6 h-6 text-white" strokeWidth={1.5} />
                 </div>
                 <h3 className="text-2xl font-medium text-white mb-2">Real-Time Analytics</h3>
                 <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                    Track performance metrics, API usage, and workflow efficiency with our built-in dashboarding tools.
                 </p>
              </div>

              {/* Fake Data Points */}
              <div className="relative z-10 flex gap-4 mt-8">
                 <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-lg px-4 py-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-0.5">Requests</span>
                    <span className="text-lg font-mono text-white">2.4M</span>
                 </div>
                 <div className="bg-zinc-900/50 backdrop-blur border border-white/5 rounded-lg px-4 py-2">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wider block mb-0.5">Latency</span>
                    <span className="text-lg font-mono text-white">42ms</span>
                 </div>
              </div>
          </div>

          {/* Card 6: One Click Deploy (Span 1) */}
          <div className="rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors duration-500 flex flex-col items-center text-center justify-center">
             
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.05),transparent_70%)] pointer-events-none"></div>

             <div className="relative z-10 w-20 h-20 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 cursor-pointer shadow-xl group-hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.3)] group-hover:border-green-500/30">
                <GitBranch className="w-8 h-8 text-white group-hover:text-green-400 transition-colors" strokeWidth={1.5} />
             </div>
             
             <h3 className="text-xl font-medium text-white mb-2">One-Click Deploy</h3>
             <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Push your changes to production instantly with zero downtime.
             </p>

             <button className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 group-hover:bg-green-600 group-hover:text-white group-hover:border-transparent transition-all duration-300">
                Deploy Now
             </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BentoGrid;