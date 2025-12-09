import React, { useState } from 'react';
import { Check, X, Zap, Shield, Globe, HelpCircle, ChevronDown, ChevronUp, ArrowRight, Gauge, Lock, Cpu, Server, Activity } from 'lucide-react';

const PricingPage: React.FC = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1400px] h-[600px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[20%] left-0 w-[400px] h-[400px] bg-blue-500/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="text-center max-w-4xl mx-auto mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
              <span className="text-xs font-medium text-zinc-300">Transparent Pricing</span>
           </div>
           <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.05]">
             Predictable Costs for <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Unpredictable Scale</span>
           </h1>
           <p className="text-xl text-zinc-400 mb-12 leading-relaxed max-w-2xl mx-auto">
             Start building for free. Upgrade when you need power, security, and global reach.
           </p>

           {/* Billing Toggle */}
           <div className="flex items-center justify-center gap-6 p-1.5 bg-zinc-900/50 backdrop-blur-md border border-white/5 rounded-full inline-flex mx-auto">
              <button 
                onClick={() => setIsAnnual(false)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${!isAnnual ? 'bg-[#1f1f1f] text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                 Monthly
              </button>
              <button 
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative flex items-center gap-2 ${isAnnual ? 'bg-[#1f1f1f] text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                 Yearly
                 <span className="text-[10px] font-bold text-green-400 bg-green-500/10 border border-green-500/20 px-1.5 py-0.5 rounded uppercase tracking-wide">
                    -20%
                 </span>
              </button>
           </div>
        </div>

        {/* --- Pricing Cards --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-32 items-start">
           
           {/* Starter Plan */}
           <div className="rounded-[32px] bg-[#0C0C0C]/80 backdrop-blur-xl border border-white/5 p-8 flex flex-col relative group hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                 <h3 className="text-xl font-medium text-white mb-2">Starter</h3>
                 <p className="text-zinc-500 text-sm leading-relaxed">Essential tools for hobbyists and side projects.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-1">
                 <span className="text-5xl font-semibold text-white tracking-tight">$0</span>
                 <span className="text-zinc-500">/mo</span>
              </div>
              <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors mb-8 text-sm">
                 Start Building
              </button>
              <div className="space-y-4 flex-1">
                 {[
                    '500 workflow runs / mo',
                    '3 active workflows',
                    'Community support',
                    '1 day log retention',
                    'Basic integrations'
                 ].map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-zinc-400">
                       <Check className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                       <span>{feature}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Pro Plan */}
           <div className="rounded-[32px] bg-[#0F0F0F] border border-green-500/30 p-8 flex flex-col relative group shadow-2xl shadow-green-900/20 transform md:-translate-y-4 z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-600 to-green-500 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-lg tracking-wide uppercase">Most Popular</div>
              
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-green-500/5 rounded-[32px] pointer-events-none"></div>

              <div className="mb-6 relative">
                 <h3 className="text-xl font-medium text-white mb-2">Pro</h3>
                 <p className="text-zinc-500 text-sm leading-relaxed">For fast-moving teams requiring power & scale.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-1 relative">
                 <span className="text-5xl font-semibold text-white tracking-tight">${isAnnual ? '39' : '49'}</span>
                 <span className="text-zinc-500">/mo</span>
              </div>
              <button className="relative w-full py-4 rounded-2xl bg-green-600 text-white font-medium hover:bg-green-500 transition-colors mb-8 shadow-lg shadow-green-900/20 text-sm">
                 Start Free Trial
              </button>
              <div className="space-y-4 flex-1 relative">
                 {[
                    '10,000 workflow runs / mo',
                    'Unlimited active workflows',
                    'Priority email support',
                    '30 days log retention',
                    'Premium integrations',
                    'Multi-step logic'
                 ].map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-zinc-200">
                       <div className="w-4 h-4 rounded-full bg-green-500/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5 text-green-500" />
                       </div>
                       <span>{feature}</span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Enterprise Plan */}
           <div className="rounded-[32px] bg-[#0C0C0C]/80 backdrop-blur-xl border border-white/5 p-8 flex flex-col relative group hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
              <div className="mb-6">
                 <h3 className="text-xl font-medium text-white mb-2">Enterprise</h3>
                 <p className="text-zinc-500 text-sm leading-relaxed">Custom solutions for large-scale organizations.</p>
              </div>
              <div className="mb-8 flex items-baseline gap-1">
                 <span className="text-5xl font-semibold text-white tracking-tight">Custom</span>
              </div>
              <button className="w-full py-4 rounded-2xl bg-white text-black font-medium hover:bg-zinc-200 transition-colors mb-8 text-sm">
                 Contact Sales
              </button>
              <div className="space-y-4 flex-1">
                 {[
                    'Unlimited workflow runs',
                    'Unlimited workflows',
                    'Dedicated success manager',
                    '1 year log retention',
                    'SSO & Advanced Security',
                    'On-premise deployment',
                    'Custom SLA'
                 ].map((feature) => (
                    <div key={feature} className="flex items-start gap-3 text-sm text-zinc-400">
                       <Check className="w-4 h-4 text-zinc-600 mt-0.5 shrink-0" />
                       <span>{feature}</span>
                    </div>
                 ))}
              </div>
           </div>

        </div>

        {/* --- Feature Bento Grid --- */}
        <div className="max-w-7xl mx-auto mb-32">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">Why upgrade to Pro?</h2>
              <p className="text-zinc-400 max-w-2xl mx-auto">
                 Unlock the full potential of Autonity with features designed for reliability, speed, and security at scale.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
              
              {/* Card 1: Performance */}
              <div className="md:col-span-2 rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
                 <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-green-500/5 to-transparent pointer-events-none"></div>
                 <div className="absolute right-10 top-1/2 -translate-y-1/2 w-32 h-32 opacity-20 group-hover:opacity-40 transition-opacity">
                    <Gauge className="w-full h-full text-green-500" />
                 </div>
                 
                 <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                       <Zap className="w-5 h-5 text-green-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">High-Performance Execution</h3>
                    <p className="text-sm text-zinc-400 max-w-sm">
                       Workflows on the Pro plan run on dedicated high-priority workers, ensuring near-zero latency even during peak usage.
                    </p>
                 </div>
              </div>

              {/* Card 2: Security */}
              <div className="rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.05),transparent_60%)]"></div>
                 
                 <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                       <Shield className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">Advanced Security</h3>
                    <p className="text-sm text-zinc-400">
                       SSO enforcement, audit logs, and role-based access control (RBAC) to keep your team secure.
                    </p>
                 </div>
              </div>

              {/* Card 3: Global Edge */}
              <div className="rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.05),transparent_60%)]"></div>
                 
                 <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mb-4">
                       <Globe className="w-5 h-5 text-purple-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">Multi-Region</h3>
                    <p className="text-sm text-zinc-400">
                       Deploy workflows to specific regions to comply with data residency laws (GDPR, CCPA).
                    </p>
                 </div>
              </div>

              {/* Card 4: Detailed Logs */}
              <div className="md:col-span-2 rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors flex flex-col justify-between">
                 {/* Visual Mockup Background */}
                 <div className="absolute right-0 bottom-0 top-0 w-[40%] bg-[#080808] border-l border-white/5 p-6 font-mono text-[10px] text-zinc-500 opacity-60">
                    <div className="flex gap-2 mb-2"><span className="text-green-500">200 OK</span> <span className="text-zinc-400">POST /v1/hooks</span></div>
                    <div className="flex gap-2 mb-2"><span className="text-green-500">200 OK</span> <span className="text-zinc-400">GET /v1/users</span></div>
                    <div className="flex gap-2 mb-2"><span className="text-yellow-500">429 RT</span> <span className="text-zinc-400">POST /v1/sync</span></div>
                    <div className="flex gap-2 mb-2"><span className="text-green-500">200 OK</span> <span className="text-zinc-400">POST /v1/email</span></div>
                 </div>

                 <div className="relative z-10 max-w-sm">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center mb-4">
                       <Activity className="w-5 h-5 text-yellow-500" />
                    </div>
                    <h3 className="text-xl font-medium text-white mb-2">Extended Observability</h3>
                    <p className="text-sm text-zinc-400">
                       Retain detailed execution logs for up to 1 year. Drill down into every step, variable, and HTTP request payload for debugging.
                    </p>
                 </div>
              </div>

           </div>
        </div>

        {/* --- Comparison Table --- */}
        <div className="max-w-6xl mx-auto mb-32">
           <h2 className="text-3xl font-medium text-white mb-12 text-center">Compare Features</h2>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="border-b border-white/10">
                       <th className="py-6 px-4 text-sm font-medium text-zinc-500 uppercase tracking-wider w-1/4">Features</th>
                       <th className="py-6 px-4 text-lg font-medium text-white w-1/4 text-center">Starter</th>
                       <th className="py-6 px-4 text-lg font-medium text-green-400 w-1/4 text-center">Pro</th>
                       <th className="py-6 px-4 text-lg font-medium text-white w-1/4 text-center">Enterprise</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {/* Usage */}
                    <tr><td colSpan={4} className="py-4 px-4 bg-white/5 text-xs font-bold text-zinc-400 uppercase tracking-wider">Usage</td></tr>
                    <TableRow label="Monthly Runs" starter="500" pro="10,000" enterprise="Unlimited" />
                    <TableRow label="Active Workflows" starter="3" pro="Unlimited" enterprise="Unlimited" />
                    <TableRow label="Team Members" starter="1" pro="5" enterprise="Unlimited" />
                    
                    {/* Features */}
                    <tr><td colSpan={4} className="py-4 px-4 bg-white/5 text-xs font-bold text-zinc-400 uppercase tracking-wider">Capabilities</td></tr>
                    <TableRow label="Visual Builder" starter={true} pro={true} enterprise={true} />
                    <TableRow label="Premium Integrations" starter={false} pro={true} enterprise={true} />
                    <TableRow label="Webhooks" starter={true} pro={true} enterprise={true} />
                    <TableRow label="Multi-step Logic" starter={false} pro={true} enterprise={true} />
                    <TableRow label="Auto-Retry" starter={false} pro={true} enterprise={true} />

                    {/* Security & Support */}
                    <tr><td colSpan={4} className="py-4 px-4 bg-white/5 text-xs font-bold text-zinc-400 uppercase tracking-wider">Security & Support</td></tr>
                    <TableRow label="Log Retention" starter="1 Day" pro="30 Days" enterprise="1 Year" />
                    <TableRow label="Support" starter="Community" pro="Priority Email" enterprise="Dedicated Agent" />
                    <TableRow label="SSO (SAML)" starter={false} pro={false} enterprise={true} />
                    <TableRow label="SLA" starter={false} pro="99.9%" enterprise="99.99%" />
                 </tbody>
              </table>
           </div>
        </div>

        {/* --- FAQ Section --- */}
        <div className="max-w-3xl mx-auto mb-20">
           <h2 className="text-3xl font-medium text-white mb-10 text-center">Frequently Asked Questions</h2>
           <div className="space-y-4">
              {[
                 { q: "What happens if I exceed my monthly run limit?", a: "If you exceed your limit, we'll notify you via email. Your workflows will continue to run for a grace period of 24 hours, after which you'll need to upgrade to the next tier to keep them active." },
                 { q: "Can I change plans at any time?", a: "Yes, you can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately, and we'll prorate any payments." },
                 { q: "Do you offer discounts for non-profits?", a: "Yes! We offer a 50% discount for eligible non-profit organizations and educational institutions. Contact our support team to apply." },
                 { q: "Is my data secure?", a: "Absolutely. We are SOC2 Type II certified and use industry-standard encryption for all data in transit and at rest. We never sell your data to third parties." },
                 { q: "What counts as a 'workflow run'?", a: "A run is counted each time one of your workflows is triggered and executes at least one step. Testing workflows in the editor does not count towards your limit." }
              ].map((item, i) => (
                 <div key={i} className="rounded-xl border border-white/5 bg-[#0C0C0C] overflow-hidden">
                    <button 
                       onClick={() => toggleFaq(i)}
                       className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                    >
                       <span className="font-medium text-zinc-200">{item.q}</span>
                       {openFaq === i ? <ChevronUp className="w-5 h-5 text-zinc-500" /> : <ChevronDown className="w-5 h-5 text-zinc-500" />}
                    </button>
                    {openFaq === i && (
                       <div className="px-6 pb-6 pt-0 text-zinc-400 leading-relaxed text-sm animate-fade-in">
                          {item.a}
                       </div>
                    )}
                 </div>
              ))}
           </div>
        </div>

        {/* --- CTA --- */}
        <div className="text-center py-20 border-t border-white/5">
           <h2 className="text-3xl font-medium text-white mb-6">Ready to get started?</h2>
           <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
              Join thousands of developers building the future of automation today.
           </p>
           <button className="px-8 py-3.5 bg-green-600 hover:bg-green-500 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_-5px_rgba(22,163,74,0.4)]">
             Create Free Account
           </button>
        </div>

      </div>
    </div>
  );
};

// Helper Component for Table Rows
const TableRow = ({ label, starter, pro, enterprise }: { label: string, starter: string | boolean, pro: string | boolean, enterprise: string | boolean }) => {
   const renderCell = (val: string | boolean) => {
      if (typeof val === 'boolean') {
         return val ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-zinc-700 mx-auto" />;
      }
      return <span className="text-zinc-300">{val}</span>;
   };

   return (
      <tr className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
         <td className="py-5 px-4 text-sm font-medium text-zinc-300">{label}</td>
         <td className="py-5 px-4 text-center">{renderCell(starter)}</td>
         <td className="py-5 px-4 text-center">{renderCell(pro)}</td>
         <td className="py-5 px-4 text-center">{renderCell(enterprise)}</td>
      </tr>
   );
};

export default PricingPage;