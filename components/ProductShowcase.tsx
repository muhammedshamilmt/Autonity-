import React from 'react';
import { Check, User, ArrowRight, MessageSquare, AlertCircle, ShieldCheck, Zap, ChevronDown, ChevronRight } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  return (
    <section className="bg-black pb-32 pt-10 relative z-20">
      <div className="container mx-auto px-4">
        
        {/* === SECTION 1: Conditional Logic === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center mb-40">
           
           {/* Left: Visual Card */}
           <div className="relative aspect-square md:aspect-[4/3] bg-gradient-to-br from-[#0B2512] to-[#000000] rounded-[32px] border border-white/5 overflow-hidden shadow-2xl p-8 flex items-center justify-center group">
              
              {/* Radial glow effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.05),transparent_70%)] pointer-events-none"></div>
              
              {/* Flowchart Container */}
              <div className="relative w-full h-full max-w-[420px] max-h-[320px] transition-transform duration-500 group-hover:scale-[1.02]">
                 
                 {/* Connection Lines (SVG) */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-30 drop-shadow-[0_0_2px_rgba(34,197,94,0.5)]">
                    {/* Top to Center */}
                    <path d="M 100 90 L 210 90 L 210 135" stroke="#22c55e" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                    {/* Center to Bottom */}
                    <path d="M 210 185 L 210 230 L 320 230" stroke="#22c55e" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                    {/* Branch out */}
                    <path d="M 100 250 L 160 250" stroke="#22c55e" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                 </svg>

                 {/* Node 1: Top Left */}
                 <div className="absolute top-4 left-0 bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 rounded-xl p-3 w-48 shadow-xl z-10 transform transition-transform hover:-translate-y-1 duration-300">
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center border border-white/5"><ArrowRight className="w-3 h-3 text-zinc-400"/></div>
                          <span className="text-xs font-medium text-zinc-200">New Lead Signup</span>
                       </div>
                       <span className="text-[9px] font-semibold text-zinc-500 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">Trigger</span>
                    </div>
                    <div className="space-y-2 bg-[#050505] p-2 rounded-lg border border-white/5">
                       <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                          <span className="w-6">If:</span>
                          <div className="h-1.5 w-20 bg-zinc-800 rounded-full"></div>
                       </div>
                       <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                          <span className="w-6">Then:</span>
                          <div className="h-1.5 w-16 bg-zinc-800 rounded-full"></div>
                       </div>
                    </div>
                 </div>

                 {/* Center Node: Logo */}
                 <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-[#050505] border border-green-500/20 rounded-2xl flex items-center justify-center shadow-[0_0_40px_-10px_rgba(34,197,94,0.2)] z-20 group-hover:shadow-[0_0_50px_-5px_rgba(34,197,94,0.4)] transition-shadow duration-500">
                     <div className="relative w-12 h-12 flex items-center justify-center">
                        <div className="absolute inset-0 bg-green-500/10 rounded-xl animate-pulse"></div>
                        <Zap className="w-6 h-6 text-green-500 fill-green-500" />
                     </div>
                 </div>

                 {/* Node 3: Bottom Right */}
                 <div className="absolute bottom-4 right-0 bg-[#0A0A0A]/90 backdrop-blur-md border border-white/10 rounded-xl p-3 w-48 shadow-xl z-10 transform transition-transform hover:-translate-y-1 duration-300 delay-75">
                    <div className="flex justify-between items-center mb-3">
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center border border-white/5"><Check className="w-3 h-3 text-zinc-400"/></div>
                          <span className="text-xs font-medium text-zinc-200">Submission Received</span>
                       </div>
                       <span className="text-[9px] font-semibold text-zinc-500 bg-zinc-900 border border-zinc-800 px-1.5 py-0.5 rounded">Trigger</span>
                    </div>
                    <div className="space-y-2 bg-[#050505] p-2 rounded-lg border border-white/5">
                       <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                          <span className="w-6">If:</span>
                          <div className="h-1.5 w-20 bg-zinc-800 rounded-full"></div>
                       </div>
                       <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                          <span className="w-6">Then:</span>
                          <div className="h-1.5 w-16 bg-zinc-800 rounded-full"></div>
                       </div>
                    </div>
                 </div>

                 {/* Decorative Tags floating */}
                 <div className="absolute top-[40%] right-[-10px] bg-[#1a1a1a]/80 backdrop-blur text-[10px] text-zinc-400 px-3 py-1.5 rounded-lg border border-white/5 shadow-lg animate-[pulse_4s_ease-in-out_infinite]">New Lead</div>
                 <div className="absolute bottom-[40%] left-[-10px] bg-[#1a1a1a]/80 backdrop-blur text-[10px] text-zinc-400 px-3 py-1.5 rounded-lg border border-white/5 shadow-lg animate-[pulse_4s_ease-in-out_infinite] delay-1000">Submission</div>

              </div>
           </div>

           {/* Right: Content */}
           <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-6">
                <span className="text-xs font-medium text-zinc-300">Conditional Logic</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-medium text-white mb-6 leading-[1.1]">
                 AI-Powered Automation to <br/> Simplify Complex Workflows
              </h2>
              <p className="text-lg text-zinc-400 mb-10 leading-relaxed max-w-lg">
                 Let AI handle repetitive and logic-based tasks so your team can stay focused on high-impact work, with less manual effort and fewer errors.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                 {['Intelligent trigger', 'Natural language', 'Predict bottlenecks', 'Smart processing'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                       <div className="w-5 h-5 rounded-full flex items-center justify-center bg-green-500/10 shrink-0">
                         <Check className="w-3 h-3 text-green-500" strokeWidth={3} />
                       </div>
                       <span className="text-zinc-300 font-medium text-sm md:text-base">{item}</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* === SECTION 2: Workflow Logs === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
           
           {/* Left: Content */}
           <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-6">
                <span className="text-xs font-medium text-zinc-300">Workflow Logs</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-medium text-white mb-6 leading-[1.1]">
                 Track Every Step With Full <br/> Workflow Transparency
              </h2>
              <p className="text-lg text-zinc-400 mb-10 leading-relaxed max-w-lg">
                 Gain complete insight into what’s happening at each step of your workflows, with detailed logs for every action and decision, so you can troubleshoot issues.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                 {['Real-time visibility', 'Clear execution flow', 'Performance insights', 'Audit-ready records'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                       <div className="w-5 h-5 rounded-full flex items-center justify-center bg-green-500/10 shrink-0">
                         <Check className="w-3 h-3 text-green-500" strokeWidth={3} />
                       </div>
                       <span className="text-zinc-300 font-medium text-sm md:text-base">{item}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Right: Visual Card */}
           <div className="order-1 lg:order-2 relative aspect-square md:aspect-[4/3] bg-gradient-to-br from-[#0B2512] to-[#000000] rounded-[32px] border border-white/5 overflow-hidden shadow-2xl p-6 md:p-12 flex flex-col justify-center group">
              
              {/* Radial glow effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.05),transparent_70%)] pointer-events-none"></div>

              <div className="relative z-10 space-y-3 max-w-md mx-auto w-full">
                 
                 {/* Connection line for the list items */}
                 <div className="absolute left-[27px] top-8 bottom-8 w-0.5 bg-zinc-800/50 -z-10"></div>

                 {/* Item 1 */}
                 <div className="bg-[#111] border border-white/5 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                          <User className="w-4 h-4 text-zinc-400" />
                       </div>
                       <span className="text-sm font-medium text-zinc-200">New Lead Created</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className="text-xs text-zinc-600 font-mono">15:42:09</span>
                       <ChevronRight className="w-4 h-4 text-zinc-700" />
                    </div>
                 </div>

                 {/* Item 2 */}
                 <div className="bg-[#111] border border-white/5 p-4 rounded-xl flex items-center justify-between shadow-lg hover:border-white/10 transition-colors">
                    <div className="flex items-center gap-4">
                       <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                          <ArrowRight className="w-4 h-4 text-zinc-400" />
                       </div>
                       <span className="text-sm font-medium text-zinc-200">Assign Sales Rep</span>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className="text-xs text-zinc-600 font-mono">15:45:46</span>
                       <ChevronRight className="w-4 h-4 text-zinc-700" />
                    </div>
                 </div>

                 {/* Item 3 (Expanded) */}
                 <div className="bg-[#0e0e0e] border border-white/10 p-4 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] relative overflow-hidden ring-1 ring-white/5">
                    {/* Top row */}
                    <div className="flex items-center justify-between mb-4">
                       <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                             <MessageSquare className="w-4 h-4 text-zinc-400" />
                          </div>
                          <span className="text-sm font-medium text-zinc-200">Send Onboarding Email</span>
                       </div>
                       <div className="flex items-center gap-3">
                            <span className="text-xs text-zinc-600 font-mono">15:47:23</span>
                            <ChevronDown className="w-4 h-4 text-zinc-500" />
                        </div>
                    </div>

                    {/* Nested Content - The "Micro Components" */}
                    <div className="space-y-2 pl-12 relative">
                        {/* Vertical line connector for nested items */}
                        <div className="absolute left-[27px] top-0 bottom-4 w-0.5 bg-zinc-800 rounded-full"></div>

                       {/* Alert Box */}
                       <div className="bg-[#1a0505] border border-red-500/10 rounded-lg p-3 flex items-start gap-3 relative hover:bg-[#250808] transition-colors cursor-default">
                          <AlertCircle className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" />
                          <div className="w-full">
                             <span className="text-[11px] font-medium text-red-400 block mb-1.5">1 Issue found</span>
                             <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-red-900/50"></div>
                             </div>
                             <div className="h-1.5 w-1/2 bg-zinc-800 rounded-full mt-1.5"></div>
                          </div>
                       </div>
                       
                       {/* Suggestion Box */}
                       <div className="bg-[#05121c] border border-blue-500/10 rounded-lg p-3 flex items-start gap-3 relative hover:bg-[#081a29] transition-colors cursor-default">
                          <ShieldCheck className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                          <div className="w-full">
                             <span className="text-[11px] font-medium text-blue-400 block mb-1.5">Suggestion</span>
                             <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-blue-900/50"></div>
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>

              </div>

           </div>

        </div>
      </div>
    </section>
  )
}

export default ProductShowcase;