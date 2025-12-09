import React from 'react';
import { 
  Zap, Code, GitBranch, Shield, Cpu, 
  Workflow, Clock, Database, Globe, 
  CheckCircle2, ArrowRight, MousePointer2, 
  Terminal, MessageSquare, Fingerprint, 
  BarChart3, RefreshCw
} from 'lucide-react';

const FeaturesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-black relative overflow-hidden">
      
      {/* --- Ambient Background --- */}
      <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* --- HERO SECTION --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
             <span className="text-xs font-medium text-zinc-300">Platform Capabilities</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.05]">
            The Operating System for <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Modern Automation</span>
           </h1>
           <p className="text-xl text-zinc-400 mb-12 leading-relaxed max-w-2xl mx-auto">
             A complete toolkit combining a visual builder, serverless code execution, and AI assistance to handle any workflow complexity.
           </p>
        </div>
      </section>

      {/* --- FEATURE DEEP DIVE 1: The Visual Builder --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
         <div className="rounded-[40px] bg-[#0C0C0C] border border-white/5 overflow-hidden relative group">
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
               
               {/* Left: Text */}
               <div className="p-10 md:p-20 flex flex-col justify-center relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-8 shadow-xl">
                     <Workflow className="w-7 h-7 text-green-500" strokeWidth={1.5} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
                     Visual Logic Builder
                  </h2>
                  <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                     Map out complex processes with a drag-and-drop canvas that handles branching, loops, and parallel execution with ease.
                  </p>
                  <ul className="space-y-4 mb-8">
                     {[
                        'Drag-and-drop triggers and actions',
                        'Multi-path conditional branching',
                        'Parallel step execution',
                        'Smart error handling paths'
                     ].map(item => (
                        <li key={item} className="flex items-center gap-3 text-sm text-zinc-300">
                           <CheckCircle2 className="w-4 h-4 text-green-500" /> {item}
                        </li>
                     ))}
                  </ul>
                  <button className="self-start text-white border-b border-green-500 pb-0.5 hover:text-green-400 hover:border-green-400 transition-colors">
                     Explore the builder &rarr;
                  </button>
               </div>

               {/* Right: Visual Mockup */}
               <div className="bg-[#080808] border-l border-white/5 relative overflow-hidden flex items-center justify-center">
                  {/* Grid Background */}
                  <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#1f1f1f 1px, transparent 1px)', backgroundSize: '20px 20px', opacity: 0.2 }}></div>
                  
                  {/* Abstract Node Graph */}
                  <div className="relative w-full max-w-md aspect-square p-8">
                      {/* Node 1 */}
                      <div className="absolute top-[20%] left-[20%] w-48 bg-[#1a1a1a] border border-white/10 rounded-xl p-3 shadow-2xl z-20">
                         <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded bg-blue-500/20 flex items-center justify-center"><Globe className="w-3 h-3 text-blue-400"/></div>
                            <span className="text-xs font-bold text-white">Webhook Received</span>
                         </div>
                         <div className="h-1.5 w-2/3 bg-zinc-800 rounded-full"></div>
                      </div>

                      {/* Connection Line 1 */}
                      <svg className="absolute inset-0 pointer-events-none z-10">
                         <path d="M 180 150 C 180 200, 280 200, 280 250" stroke="#333" strokeWidth="2" fill="none" />
                      </svg>

                      {/* Node 2 */}
                      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 w-48 bg-[#1a1a1a] border border-green-500/30 rounded-xl p-3 shadow-[0_0_30px_rgba(34,197,94,0.1)] z-20">
                         <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded bg-green-500/20 flex items-center justify-center"><Code className="w-3 h-3 text-green-400"/></div>
                            <span className="text-xs font-bold text-white">Transform Data</span>
                         </div>
                         <div className="space-y-1.5">
                            <div className="h-1.5 w-full bg-zinc-800 rounded-full"></div>
                            <div className="h-1.5 w-1/2 bg-zinc-800 rounded-full"></div>
                         </div>
                      </div>

                      {/* Connection Line 2 */}
                      <svg className="absolute inset-0 pointer-events-none z-10">
                         <path d="M 280 310 C 280 360, 380 360, 380 410" stroke="#333" strokeWidth="2" fill="none" />
                         <path d="M 280 310 C 280 360, 180 360, 180 410" stroke="#333" strokeWidth="2" fill="none" strokeDasharray="4 4" />
                      </svg>

                      {/* Cursor */}
                      <div className="absolute top-[60%] left-[60%] animate-pulse z-30">
                         <MousePointer2 className="w-6 h-6 text-white fill-black" />
                      </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* --- BENTO GRID: Core Features --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
         <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-medium text-white mb-6">Built for Developers,<br/> Designed for Everyone</h2>
            <p className="text-zinc-400 max-w-2xl text-lg">
               Whether you prefer low-code or full-code, Autonity adapts to your workflow.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]">
            
            {/* Card 1: Serverless Code (Span 2) */}
            <div className="md:col-span-2 md:row-span-2 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col">
               <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                  <Terminal className="w-40 h-40 text-white" />
               </div>
               
               <div className="relative z-10 mb-auto">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6">
                     <Code className="w-6 h-6 text-purple-400" />
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-3">Serverless Functions</h3>
                  <p className="text-zinc-400 leading-relaxed max-w-sm">
                     When pre-built integrations aren't enough, drop into code. Write Node.js or Python directly in the workflow to handle custom logic, data transformation, or complex math.
                  </p>
               </div>

               {/* Code Editor Visual */}
               <div className="mt-8 bg-[#050505] rounded-xl border border-white/10 p-4 font-mono text-xs text-zinc-300 shadow-2xl">
                  <div className="flex gap-1.5 mb-3 border-b border-white/5 pb-2">
                     <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                     <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                  </div>
                  <p><span className="text-purple-400">export default</span> <span className="text-blue-400">async</span> <span className="text-purple-400">function</span>({'{'} steps {'}'}) {'{'}</p>
                  <p className="pl-4 text-zinc-500">// Transform incoming payload</p>
                  <p className="pl-4"><span className="text-purple-400">const</span> data = steps.trigger.event.body;</p>
                  <p className="pl-4"><span className="text-purple-400">return</span> {'{'}</p>
                  <p className="pl-8">processed: data.items.map(i ={'>'} i.value * <span className="text-orange-400">100</span>)</p>
                  <p className="pl-4">{'}'};</p>
                  <p>{'}'}</p>
               </div>
            </div>

            {/* Card 2: AI Assistant */}
            <div className="md:col-span-2 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
               <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
               
               <div className="relative z-10 flex flex-col h-full justify-between">
                  <div className="flex items-start justify-between">
                     <div>
                        <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-4">
                           <Cpu className="w-6 h-6 text-green-400" />
                        </div>
                        <h3 className="text-xl font-medium text-white mb-2">AI Copilot</h3>
                        <p className="text-zinc-400 text-sm">Describe your workflow in plain English, and let our AI generate the structure for you.</p>
                     </div>
                  </div>
                  
                  {/* Chat Bubble Visual */}
                  <div className="mt-4 bg-zinc-900/50 border border-white/5 rounded-lg p-3 flex gap-3 items-center">
                     <MessageSquare className="w-4 h-4 text-zinc-500" />
                     <span className="text-xs text-zinc-300">"Create a flow that syncs new Shopify orders to Airtable..."</span>
                  </div>
               </div>
            </div>

            {/* Card 3: Human in the Loop */}
            <div className="md:col-span-1 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
               <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-4">
                  <Fingerprint className="w-5 h-5 text-blue-400" />
               </div>
               <div>
                  <h3 className="text-lg font-medium text-white mb-2">Human Approval</h3>
                  <p className="text-zinc-400 text-sm">Pause workflows until a human clicks 'Approve' via Slack or Email.</p>
               </div>
            </div>

            {/* Card 4: Retries */}
            <div className="md:col-span-1 rounded-[32px] bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
               <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-4">
                  <RefreshCw className="w-5 h-5 text-orange-400" />
               </div>
               <div>
                  <h3 className="text-lg font-medium text-white mb-2">Smart Retries</h3>
                  <p className="text-zinc-400 text-sm">Automatically retry failed steps with exponential backoff logic.</p>
               </div>
            </div>

         </div>
      </section>

      {/* --- FEATURE LIST: Detailed Breakdown --- */}
      <section className="container mx-auto px-6 md:px-12 mb-20">
         <div className="border-t border-white/5 pt-20">
            <h2 className="text-2xl font-medium text-white mb-12">More under the hood</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-y-12 gap-x-8">
               {[
                  { icon: GitBranch, title: "Version Control", desc: "Every save creates a version. Rollback to any previous state instantly." },
                  { icon: Shield, title: "Secret Management", desc: "Store API keys and tokens in a secure vault. Secrets are never exposed in logs." },
                  { icon: Clock, title: "Cron Scheduling", desc: "Run workflows on complex recurring schedules (e.g. 'Every first Monday')." },
                  { icon: Database, title: "State Management", desc: "Persist data between workflow runs using the built-in key-value store." },
                  { icon: Globe, title: "Webhooks", desc: "Instantly trigger workflows via HTTP POST requests from any external service." },
                  { icon: BarChart3, title: "Execution Metrics", desc: "Monitor success rates, step duration, and API usage quotas in real-time." },
               ].map((feature, i) => (
                  <div key={i} className="flex gap-4 items-start">
                     <div className="mt-1 w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                        <feature.icon className="w-4 h-4 text-zinc-400" />
                     </div>
                     <div>
                        <h4 className="text-white font-medium mb-2">{feature.title}</h4>
                        <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

    </div>
  );
};

export default FeaturesPage;