import React, { useState, useEffect } from 'react';
import { Search, ChevronRight, Terminal, Copy, Check, AlertCircle, FileText, Zap, Box, Key, Play, Code as CodeIcon, Server, Shield, Globe, Lock, AlertTriangle, Info } from 'lucide-react';

const DocsPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('quick-start');
  const [activeLanguage, setActiveLanguage] = useState<'node' | 'python' | 'curl'>('node');

  // Scroll to top of content area when section changes
  useEffect(() => {
    const contentArea = document.getElementById('docs-content-area');
    if (contentArea) {
      contentArea.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeSection]);

  const navigation = [
    {
      category: 'Getting Started',
      items: [
        { id: 'quick-start', label: 'Quick Start', icon: Zap },
        { id: 'authentication', label: 'Authentication', icon: Key },
        { id: 'installation', label: 'Installation', icon: Box },
      ]
    },
    {
      category: 'Core Concepts',
      items: [
        { id: 'workflows', label: 'Workflows', icon: Play },
        { id: 'triggers', label: 'Triggers & Events', icon: CodeIcon },
        { id: 'security', label: 'Security', icon: Shield },
      ]
    },
    {
      category: 'API Reference',
      items: [
        { id: 'endpoints', label: 'Endpoints', icon: Server },
        { id: 'webhooks', label: 'Webhooks', icon: Globe },
        { id: 'errors', label: 'Error Codes', icon: AlertTriangle },
      ]
    }
  ];

  return (
    // Fixed height container for independent scrolling, accounting for navbar padding
    <div className="h-screen pt-28 flex flex-col md:flex-row max-w-7xl mx-auto w-full overflow-hidden">
      
      {/* --- Left Sidebar Navigation (Fixed Scroll) --- */}
      <aside className="hidden md:block w-64 lg:w-72 shrink-0 border-r border-white/10 bg-[#050505]/50 backdrop-blur-xl h-full overflow-y-auto custom-scrollbar">
        <div className="p-6 pb-20">
           {/* Search Docs */}
           <div className="relative group mb-8">
              <div className="absolute inset-0 bg-green-500/10 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center bg-[#0A0A0A] border border-white/10 rounded-lg px-3 py-2.5">
                 <Search className="w-4 h-4 text-zinc-500 mr-3" />
                 <input 
                   type="text" 
                   placeholder="Search..." 
                   className="bg-transparent w-full text-sm text-white placeholder-zinc-600 focus:outline-none"
                 />
                 <span className="text-[10px] text-zinc-600 border border-zinc-800 rounded px-1.5 py-0.5 font-mono">⌘K</span>
              </div>
           </div>

           {/* Nav Links */}
           <nav className="space-y-8">
              {navigation.map((section) => (
                <div key={section.category}>
                   <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-3 px-2 font-mono">
                     {section.category}
                   </h3>
                   <ul className="space-y-0.5">
                      {section.items.map((item) => (
                        <li key={item.id}>
                           <button
                             onClick={() => setActiveSection(item.id)}
                             className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all duration-200 group ${
                               activeSection === item.id 
                                 ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                                 : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                             }`}
                           >
                              <item.icon className={`w-4 h-4 ${activeSection === item.id ? 'text-green-500' : 'text-zinc-500 group-hover:text-white'}`} />
                              {item.label}
                              {activeSection === item.id && <ChevronRight className="w-3 h-3 ml-auto opacity-50" />}
                           </button>
                        </li>
                      ))}
                   </ul>
                </div>
              ))}
           </nav>
        </div>
      </aside>

      {/* --- Main Content Area (Independent Scroll) --- */}
      <main id="docs-content-area" className="flex-1 min-w-0 h-full overflow-y-auto custom-scrollbar relative">
         <div className="max-w-4xl mx-auto px-6 py-10 md:px-16 md:py-16 pb-32">
            
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-zinc-500 mb-8 font-mono border-b border-white/5 pb-4">
               <span>Docs</span>
               <ChevronRight className="w-3 h-3" />
               <span className="text-zinc-300">
                  {navigation.find(g => g.items.find(i => i.id === activeSection))?.category}
               </span>
               <ChevronRight className="w-3 h-3" />
               <span className="text-green-400 font-medium">
                  {navigation.flatMap(g => g.items).find(i => i.id === activeSection)?.label}
               </span>
            </div>

            {/* --- CONTENT SWITCHER --- */}
            
            {/* 1. Quick Start */}
            {activeSection === 'quick-start' && (
              <div className="animate-fade-in space-y-8">
                 <Header title="Quick Start Guide" desc="Get up and running with the Autonity SDK in less than 5 minutes." />

                 <Step number={1} title="Install the SDK">
                    <p className="text-zinc-400 mb-4 text-sm leading-relaxed">Autonity is available for Node.js, Python, and Go. Install the package using your preferred package manager.</p>
                    <CodeBlock code="npm install @autonity/sdk" language="bash" filename="terminal" />
                 </Step>

                 <Step number={2} title="Initialize Client">
                    <p className="text-zinc-400 mb-4 text-sm leading-relaxed">
                       Import the client and initialize it with your API Key. You can find your key in the <a href="#" className="text-green-400 hover:underline">Dashboard settings</a>.
                    </p>
                    <LanguageTabs active={activeLanguage} onChange={setActiveLanguage} />
                    <CodeSnippet language={activeLanguage} type="init" />
                 </Step>

                 <div className="bg-blue-500/5 border border-blue-500/10 rounded-xl p-6 flex items-start gap-4">
                    <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                       <h4 className="text-blue-400 font-medium mb-1 text-sm">Developer Note</h4>
                       <p className="text-sm text-blue-400/80 leading-relaxed">
                          We recommend storing your API keys in environment variables rather than hardcoding them to prevent leaks.
                       </p>
                    </div>
                 </div>
              </div>
            )}

            {/* 2. Authentication */}
            {activeSection === 'authentication' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Authentication" desc="Autonity uses API keys to authenticate requests. You can view and manage your API keys in the dashboard." />
                  
                  <div className="space-y-4">
                     <h3 className="text-xl font-medium text-white">Bearer Token</h3>
                     <p className="text-zinc-400 leading-relaxed">
                        Your API keys carry many privileges, so be sure to keep them secure! Do not share your secret API keys in publicly accessible areas such as GitHub, client-side code, and so forth.
                     </p>
                     <p className="text-zinc-400 leading-relaxed">
                        Authentication to the API is performed via HTTP Basic Auth. Provide your API key as the basic auth username value. You do not need to provide a password.
                     </p>
                  </div>

                  <div className="bg-[#0C0C0C] border border-white/10 rounded-xl p-6 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                         <Key className="w-24 h-24 text-white" />
                      </div>
                      <h4 className="text-sm font-mono text-zinc-500 mb-4 uppercase tracking-wider">HTTP Header Example</h4>
                      <div className="font-mono text-sm space-y-2">
                         <div className="text-zinc-400">Authorization: Bearer <span className="text-green-400">at_live_b4a8c9d2e1f3...</span></div>
                         <div className="text-zinc-400">Content-Type: application/json</div>
                      </div>
                  </div>
                  
                  <div className="space-y-4">
                     <h3 className="text-xl font-medium text-white">Key Rolling</h3>
                     <p className="text-zinc-400 leading-relaxed">
                        If you believe your key has been compromised, you can roll it in the dashboard. This will immediately invalidate the old key and generate a new one.
                     </p>
                  </div>
               </div>
            )}

            {/* 3. Installation */}
            {activeSection === 'installation' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Installation" desc="Add the Autonity SDK to your project to start building automated workflows." />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <h3 className="text-lg font-medium text-white">Node.js</h3>
                        <CodeBlock code="npm install @autonity/sdk" language="bash" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="text-lg font-medium text-white">Python</h3>
                        <CodeBlock code="pip install autonity" language="bash" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="text-lg font-medium text-white">Go</h3>
                        <CodeBlock code="go get github.com/autonity/go-sdk" language="bash" />
                     </div>
                     <div className="space-y-2">
                        <h3 className="text-lg font-medium text-white">Ruby</h3>
                        <CodeBlock code="gem install autonity" language="bash" />
                     </div>
                  </div>

                  <div className="border-t border-white/5 pt-8">
                     <h3 className="text-xl font-medium text-white mb-4">Requirements</h3>
                     <ul className="list-disc list-inside space-y-2 text-zinc-400">
                        <li>Node.js 14+ or newer</li>
                        <li>Python 3.6+ or newer</li>
                        <li>An active Autonity account</li>
                     </ul>
                  </div>
               </div>
            )}

            {/* 4. Workflows */}
            {activeSection === 'workflows' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Workflows" desc="Workflows are the core unit of execution in Autonity. They represent a directed acyclic graph (DAG) of steps." />

                  <div className="space-y-4">
                     <h3 className="text-xl font-medium text-white">Structure</h3>
                     <p className="text-zinc-400 leading-relaxed">
                        A workflow consists of <code className="text-green-400 bg-green-500/10 px-1 rounded">triggers</code>, <code className="text-green-400 bg-green-500/10 px-1 rounded">steps</code>, and <code className="text-green-400 bg-green-500/10 px-1 rounded">edges</code>. When a trigger fires, the workflow engine traverses the graph, executing steps in dependency order.
                     </p>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0C0C0C] overflow-hidden">
                     <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/[0.02]">
                        <span className="text-xs font-mono text-zinc-400">workflow.json</span>
                        <span className="text-[10px] uppercase text-zinc-600 font-mono">JSON</span>
                     </div>
                     <div className="p-4 overflow-x-auto">
                        <pre className="font-mono text-sm leading-relaxed text-zinc-300">
{`{
  "id": "wf_123456789",
  "name": "New User Onboarding",
  "trigger": {
    "type": "webhook",
    "event": "user.created"
  },
  "steps": [
    {
      "id": "step_1",
      "action": "email.send",
      "config": { "template": "welcome" }
    },
    {
      "id": "step_2",
      "action": "crm.update",
      "dependsOn": ["step_1"]
    }
  ]
}`}
                        </pre>
                     </div>
                  </div>
               </div>
            )}

            {/* 5. Triggers & Events */}
            {activeSection === 'triggers' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Triggers & Events" desc="Automate your workflows based on external events, schedules, or manual inputs." />

                  <div className="grid gap-6">
                     <div className="p-6 rounded-xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="p-2 rounded bg-blue-500/10 text-blue-400"><Globe className="w-5 h-5"/></div>
                           <h3 className="text-lg font-medium text-white">Webhook Triggers</h3>
                        </div>
                        <p className="text-sm text-zinc-400 mb-4">Fire a workflow when an HTTP POST request is received at a unique URL.</p>
                        <code className="text-xs bg-black p-2 rounded block border border-white/5 text-zinc-500 font-mono">POST https://api.autonity.com/hooks/v1/YOUR_ID</code>
                     </div>

                     <div className="p-6 rounded-xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="p-2 rounded bg-yellow-500/10 text-yellow-400"><CodeIcon className="w-5 h-5"/></div>
                           <h3 className="text-lg font-medium text-white">Schedule Triggers</h3>
                        </div>
                        <p className="text-sm text-zinc-400 mb-4">Run workflows at specific intervals using cron syntax.</p>
                        <div className="flex gap-2 text-xs font-mono">
                           <span className="bg-zinc-800 px-2 py-1 rounded text-zinc-300">0 9 * * 1-5</span>
                           <span className="text-zinc-500 py-1">Run at 9am Mon-Fri</span>
                        </div>
                     </div>

                     <div className="p-6 rounded-xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                           <div className="p-2 rounded bg-purple-500/10 text-purple-400"><Zap className="w-5 h-5"/></div>
                           <h3 className="text-lg font-medium text-white">Event Triggers</h3>
                        </div>
                        <p className="text-sm text-zinc-400">Subscribe to events from connected integrations like GitHub, Slack, or Stripe.</p>
                     </div>
                  </div>
               </div>
            )}

            {/* 6. Security */}
            {activeSection === 'security' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Security" desc="Security is built into the core of Autonity. Learn how we protect your data and execution environments." />

                  <div className="space-y-6">
                     <div className="flex gap-4 items-start">
                        <div className="mt-1 p-2 bg-green-500/10 rounded-lg border border-green-500/20"><Lock className="w-4 h-4 text-green-500"/></div>
                        <div>
                           <h3 className="text-lg font-medium text-white mb-2">TLS Encryption</h3>
                           <p className="text-zinc-400 text-sm leading-relaxed">All data in transit is encrypted via TLS 1.3. We do not support non-encrypted HTTP traffic.</p>
                        </div>
                     </div>

                     <div className="flex gap-4 items-start">
                        <div className="mt-1 p-2 bg-green-500/10 rounded-lg border border-green-500/20"><Shield className="w-4 h-4 text-green-500"/></div>
                        <div>
                           <h3 className="text-lg font-medium text-white mb-2">IP Whitelisting</h3>
                           <p className="text-zinc-400 text-sm leading-relaxed">Restrict API access to specific IP addresses from your organization's settings page.</p>
                        </div>
                     </div>

                     <div className="flex gap-4 items-start">
                        <div className="mt-1 p-2 bg-green-500/10 rounded-lg border border-green-500/20"><Check className="w-4 h-4 text-green-500"/></div>
                        <div>
                           <h3 className="text-lg font-medium text-white mb-2">SOC2 Type II</h3>
                           <p className="text-zinc-400 text-sm leading-relaxed">Autonity is fully compliant with SOC2 Type II standards, ensuring enterprise-grade security controls.</p>
                        </div>
                     </div>
                  </div>
               </div>
            )}

            {/* 7. Endpoints */}
            {activeSection === 'endpoints' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Endpoints" desc="A comprehensive reference of available API endpoints." />

                  <div className="space-y-6">
                     <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider font-mono">Workflows</h3>
                     <EndpointCard method="GET" path="/v1/workflows" desc="List allconfigured workflows in your organization." />
                     <EndpointCard method="POST" path="/v1/workflows" desc="Create a new workflow programmatically." />
                     <EndpointCard method="GET" path="/v1/workflows/:id" desc="Retrieve details of a specific workflow." />
                     <EndpointCard method="POST" path="/v1/workflows/:id/trigger" desc="Manually trigger a specific workflow execution." />
                  </div>

                  <div className="space-y-6 mt-12">
                     <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-wider font-mono">Executions</h3>
                     <EndpointCard method="GET" path="/v1/executions" desc="List recent workflow executions." />
                     <EndpointCard method="GET" path="/v1/executions/:id/logs" desc="Get detailed step-by-step logs for an execution." />
                  </div>
               </div>
            )}

            {/* 8. Webhooks */}
            {activeSection === 'webhooks' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Webhooks" desc="Listen for events happening within Autonity in real-time." />

                  <div className="space-y-4">
                     <h3 className="text-xl font-medium text-white">Verifying Signatures</h3>
                     <p className="text-zinc-400 leading-relaxed">
                        Autonity signs all webhook events so you can verify that the request truly came from us. The signature is stored in the <code className="text-sm font-mono bg-zinc-800 px-1 rounded">X-Autonity-Signature</code> header.
                     </p>
                  </div>

                  <CodeBlock language="javascript" filename="verify-signature.js" code={`const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const hmac = crypto.createHmac('sha256', secret);
  const digest = hmac.update(payload).digest('hex');
  return signature === digest;
}`} />

                  <div className="bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-6 flex items-start gap-4">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div>
                       <h4 className="text-yellow-500 font-medium mb-1 text-sm">Retry Logic</h4>
                       <p className="text-sm text-yellow-500/80 leading-relaxed">
                          We expect a 2xx response code. If your server returns anything else, we will retry sending the webhook with exponential backoff for up to 24 hours.
                       </p>
                    </div>
                 </div>
               </div>
            )}

            {/* 9. Error Codes */}
            {activeSection === 'errors' && (
               <div className="animate-fade-in space-y-10">
                  <Header title="Error Codes" desc="Standard HTTP status codes are used to indicate success or failure of an API request." />

                  <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0C0C0C]">
                     <table className="w-full text-left border-collapse">
                        <thead>
                           <tr className="bg-white/5 border-b border-white/5">
                              <th className="p-4 text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">Code</th>
                              <th className="p-4 text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">Meaning</th>
                              <th className="p-4 text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">Description</th>
                           </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                           <tr>
                              <td className="p-4 text-green-400 font-mono text-sm">200</td>
                              <td className="p-4 text-white text-sm font-medium">OK</td>
                              <td className="p-4 text-zinc-400 text-sm">Everything worked as expected.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-blue-400 font-mono text-sm">201</td>
                              <td className="p-4 text-white text-sm font-medium">Created</td>
                              <td className="p-4 text-zinc-400 text-sm">The resource was successfully created.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-yellow-500 font-mono text-sm">400</td>
                              <td className="p-4 text-white text-sm font-medium">Bad Request</td>
                              <td className="p-4 text-zinc-400 text-sm">The request was unacceptable, often due to missing parameters.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-yellow-500 font-mono text-sm">401</td>
                              <td className="p-4 text-white text-sm font-medium">Unauthorized</td>
                              <td className="p-4 text-zinc-400 text-sm">No valid API key provided.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-yellow-500 font-mono text-sm">403</td>
                              <td className="p-4 text-white text-sm font-medium">Forbidden</td>
                              <td className="p-4 text-zinc-400 text-sm">The API key does not have permissions to perform the request.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-yellow-500 font-mono text-sm">404</td>
                              <td className="p-4 text-white text-sm font-medium">Not Found</td>
                              <td className="p-4 text-zinc-400 text-sm">The requested resource does not exist.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-red-500 font-mono text-sm">429</td>
                              <td className="p-4 text-white text-sm font-medium">Too Many Requests</td>
                              <td className="p-4 text-zinc-400 text-sm">You hit the rate limit. Please back off and try again.</td>
                           </tr>
                           <tr>
                              <td className="p-4 text-red-500 font-mono text-sm">500</td>
                              <td className="p-4 text-white text-sm font-medium">Server Error</td>
                              <td className="p-4 text-zinc-400 text-sm">Something went wrong on our end.</td>
                           </tr>
                        </tbody>
                     </table>
                  </div>
               </div>
            )}

         </div>
         
         {/* Decorative fade at bottom of content scroll */}
         <div className="sticky bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>
      </main>

      {/* --- Right Sidebar - On This Page (Fixed) --- */}
      <aside className="hidden xl:block w-64 shrink-0 h-full p-8 border-l border-white/5 mr-6 overflow-y-auto">
          <h4 className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-4 font-mono">Context</h4>
          <ul className="space-y-3 text-sm border-l border-white/5 pl-4">
              <li><a href="#" className="text-green-400 border-l border-green-500 -ml-[17px] pl-4 block transition-colors">Overview</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors block">Parameters</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors block">Responses</a></li>
              <li><a href="#" className="text-zinc-500 hover:text-zinc-300 transition-colors block">Examples</a></li>
          </ul>
      </aside>

    </div>
  );
};

// --- Helper Components ---

const Header = ({ title, desc }: { title: string, desc: string }) => (
   <div className="mb-12 border-b border-white/5 pb-8">
      <h1 className="text-4xl font-semibold text-white mb-4 tracking-tight">{title}</h1>
      <p className="text-lg text-zinc-400 leading-relaxed max-w-3xl">{desc}</p>
   </div>
);

const Step = ({ number, title, children }: { number: number, title: string, children?: React.ReactNode }) => (
   <div className="relative pl-12">
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-mono text-zinc-300">
         {number}
      </div>
      <div className="absolute left-[11px] top-8 bottom-0 w-px bg-zinc-800 last:hidden"></div>
      <h3 className="text-xl font-medium text-white mb-3">{title}</h3>
      <div>{children}</div>
   </div>
);

const CodeBlock = ({ code, language, filename }: { code: string, language: string, filename?: string }) => {
   const [copied, setCopied] = useState(false);

   const handleCopy = () => {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
   };

   return (
      <div className="rounded-xl border border-white/10 bg-[#0C0C0C] overflow-hidden group">
         {filename && (
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-white/[0.02]">
               <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-zinc-500" />
                  <span className="text-xs font-mono text-zinc-400">{filename}</span>
               </div>
               <span className="text-[10px] uppercase text-zinc-600 font-mono">{language}</span>
            </div>
         )}
         <div className="p-4 relative group">
            <button 
               onClick={handleCopy}
               className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white transition-all opacity-0 group-hover:opacity-100 z-10"
            >
               {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
            <pre className="font-mono text-sm text-zinc-300 overflow-x-auto custom-scrollbar">
               <code>{code}</code>
            </pre>
         </div>
      </div>
   );
};

const LanguageTabs = ({ active, onChange }: { active: string, onChange: (lang: 'node' | 'python' | 'curl') => void }) => (
   <div className="flex gap-1 mb-0 border-b border-white/5">
      {['node', 'python', 'curl'].map((lang) => (
         <button
           key={lang}
           onClick={() => onChange(lang as any)}
           className={`px-4 py-2 text-xs font-medium font-mono uppercase transition-all relative top-[1px] ${
              active === lang 
                ? 'text-green-400 border-b border-green-400 bg-green-500/5' 
                : 'text-zinc-500 hover:text-zinc-300'
           }`}
         >
            {lang}
         </button>
      ))}
   </div>
);

const CodeSnippet = ({ language, type }: { language: string, type: 'init' }) => {
   const snippets = {
      node: `import { Autonity } from '@autonity/sdk';

const client = new Autonity({
  apiKey: process.env.AUTONITY_KEY
});

// Verify connection
await client.ping();`,
      python: `from autonity import Client

client = Client(api_key="your_api_key")

# Verify connection
client.ping()`,
      curl: `curl -X GET https://api.autonity.com/v1/ping \\
  -H "Authorization: Bearer YOUR_API_KEY"`
   };

   return <CodeBlock code={snippets[language as keyof typeof snippets]} language={language} />;
};

const EndpointCard = ({ method, path, desc }: { method: string, path: string, desc: string }) => {
   const colors = {
      GET: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      POST: 'bg-green-500/10 text-green-400 border-green-500/20',
      DELETE: 'bg-red-500/10 text-red-400 border-red-500/20',
      PUT: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
   };

   return (
      <div className="rounded-xl border border-white/5 bg-[#0A0A0A] p-5 hover:border-white/10 transition-colors group">
         <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-3">
            <span className={`self-start px-2.5 py-1 rounded text-[10px] font-bold border font-mono tracking-wide ${colors[method as keyof typeof colors]}`}>
               {method}
            </span>
            <code className="text-sm font-mono text-zinc-200 group-hover:text-white transition-colors">{path}</code>
         </div>
         <p className="text-sm text-zinc-400 leading-relaxed">{desc}</p>
      </div>
   );
}

export default DocsPage;