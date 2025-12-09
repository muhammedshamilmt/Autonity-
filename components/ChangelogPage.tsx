import React from 'react';
import { Sparkles, Bug, Wrench, ArrowRight, Calendar } from 'lucide-react';

const ChangelogPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-black relative">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-4xl relative z-10">
         
         <div className="text-center mb-24">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-6">
              <span className="text-xs font-medium text-zinc-300">Product Updates</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
               What's New in Autonity
            </h1>
            <p className="text-lg text-zinc-400">
               New features, improvements, and fixes.
            </p>
         </div>

         <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-[20px] md:left-[24px] top-0 bottom-0 w-px bg-white/10"></div>

            <div className="space-y-16">
               
               {/* Entry 1 */}
               <ChangelogEntry 
                  version="v2.4.0"
                  date="October 24, 2025"
                  title="The AI Copilot Update"
                  image="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80"
                  badges={['New Feature', 'Major Update']}
               >
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                     We've completely overhauled how you build workflows. Introducing AI Copilot: describe what you want to achieve in plain English, and Autonity will generate the entire workflow structure, including triggers, logic, and integrations.
                  </p>
                  <ul className="space-y-3">
                     <ChangeItem type="new" text="AI Copilot: Generate workflows from natural language prompts." />
                     <ChangeItem type="new" text="Smart Suggestions: Get auto-complete recommendations for field mapping." />
                     <ChangeItem type="improve" text="Visual Builder: 2x faster rendering performance for large graphs." />
                  </ul>
               </ChangelogEntry>

               {/* Entry 2 */}
               <ChangelogEntry 
                  version="v2.3.5"
                  date="September 12, 2025"
                  title="Performance & Stability"
                  badges={['Improvement']}
               >
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                     This release focuses on under-the-hood improvements to our execution engine, reducing cold-start times for serverless functions by 40%.
                  </p>
                  <ul className="space-y-3">
                     <ChangeItem type="improve" text="Reduced cold-start latency for Node.js 18 runtime." />
                     <ChangeItem type="improve" text="Webhook ingress throughput increased to 10k req/s." />
                     <ChangeItem type="fix" text="Fixed an issue where logs would occasionally appear out of order." />
                  </ul>
               </ChangelogEntry>

               {/* Entry 3 */}
               <ChangelogEntry 
                  version="v2.3.0"
                  date="August 30, 2025"
                  title="Teams & Roles"
                  badges={['New Feature']}
               >
                  <p className="text-zinc-400 mb-6 leading-relaxed">
                     Enterprise-grade collaboration is finally here. You can now invite team members with specific roles (Admin, Editor, Viewer) and enforce SSO via SAML.
                  </p>
                  <ul className="space-y-3">
                     <ChangeItem type="new" text="Role-Based Access Control (RBAC)." />
                     <ChangeItem type="new" text="SAML SSO for Enterprise plans." />
                     <ChangeItem type="new" text="Audit Logs: Track who changed what and when." />
                  </ul>
               </ChangelogEntry>

               {/* Entry 4 */}
               <ChangelogEntry 
                  version="v2.2.1"
                  date="August 15, 2025"
                  title="Integrations Expansion"
                  badges={['Improvement']}
               >
                  <ul className="space-y-3">
                     <ChangeItem type="new" text="Added support for Linear, Notion, and Airtable integrations." />
                     <ChangeItem type="fix" text="Resolved authentication timeout issues with the Salesforce connector." />
                  </ul>
               </ChangelogEntry>

            </div>
         </div>

      </div>
    </div>
  );
};

const ChangelogEntry = ({ version, date, title, children, badges, image }: any) => (
   <div className="relative pl-12 md:pl-16">
      {/* Dot */}
      <div className="absolute left-[14px] md:left-[18px] top-1.5 w-3 h-3 rounded-full bg-black border-2 border-green-500 z-10 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
      
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4">
         <span className="text-xs font-mono text-zinc-500 flex items-center gap-1.5 bg-[#111] px-2 py-1 rounded border border-white/5 self-start">
            <Calendar className="w-3 h-3" /> {date}
         </span>
         <span className="text-xs font-bold text-green-400 font-mono tracking-wide">{version}</span>
      </div>

      <h2 className="text-2xl font-medium text-white mb-4">{title}</h2>

      {image && (
         <div className="mb-8 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img src={image} alt={title} className="w-full h-auto opacity-90 hover:opacity-100 transition-opacity" />
         </div>
      )}

      {badges && (
         <div className="flex flex-wrap gap-2 mb-6">
            {badges.map((b: string) => (
               <span key={b} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-medium text-zinc-300 uppercase tracking-wide">
                  {b}
               </span>
            ))}
         </div>
      )}

      <div className="text-base text-zinc-400">
         {children}
      </div>
   </div>
);

const ChangeItem = ({ type, text }: { type: 'new' | 'improve' | 'fix', text: string }) => {
   const icons = {
      new: { icon: Sparkles, color: 'text-green-400', bg: 'bg-green-400/10' },
      improve: { icon: Wrench, color: 'text-blue-400', bg: 'bg-blue-400/10' },
      fix: { icon: Bug, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
   };
   const style = icons[type];
   const Icon = style.icon;

   return (
      <li className="flex gap-3 items-start">
         <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center shrink-0 ${style.bg}`}>
            <Icon className={`w-3 h-3 ${style.color}`} />
         </div>
         <span className="text-zinc-300 text-sm leading-relaxed">{text}</span>
      </li>
   );
};

export default ChangelogPage;