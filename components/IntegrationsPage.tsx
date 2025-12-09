import React, { useState } from 'react';
import { Search, ArrowRight, Terminal, Plus, Github, Slack, Figma, Trello, Mail, MessageSquare, Database, Cloud, Code, Globe, Shield, Cpu, Layers, ChevronLeft, Check, Zap, Play, ExternalLink, Activity, Lock, AlertCircle } from 'lucide-react';

// --- Types ---
interface Integration {
  id: string;
  name: string;
  icon: any;
  color: string;
  bgGradient: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  triggers: Array<{ title: string; desc: string }>;
  actions: Array<{ title: string; desc: string }>;
  popularPairings: string[];
}

// --- Data ---
const integrationsData: Integration[] = [
  {
    id: 'slack',
    name: 'Slack',
    icon: Slack,
    color: 'text-purple-400',
    bgGradient: 'from-purple-500/20 to-purple-900/5',
    category: 'Communication',
    shortDesc: 'Send notifications, approve workflows, and collaborate directly from your channels.',
    fullDesc: 'Connect Autonity with Slack to bring your team\'s communication into your automated workflows. Receive real-time alerts, manage approvals without leaving the chat, and create dedicated channels for incidents automatically.',
    features: ['Real-time channel notifications', 'Interactive approval buttons', 'Thread management', 'Block Kit UI support'],
    triggers: [
      { title: 'New Message', desc: 'Triggers when a new message is posted to a specific channel.' },
      { title: 'New Reaction', desc: 'Triggers when a user adds a specific emoji reaction.' },
      { title: 'User Joins Channel', desc: 'Triggers when a new user joins a specific channel.' },
    ],
    actions: [
      { title: 'Send Message', desc: 'Post a message to a public channel, private group, or DM.' },
      { title: 'Update Status', desc: 'Change a user\'s status and emoji presence.' },
      { title: 'Create Channel', desc: 'Creates a new channel for a project or incident.' },
    ],
    popularPairings: ['GitHub', 'Linear', 'Jira']
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: Github,
    color: 'text-white',
    bgGradient: 'from-zinc-500/20 to-zinc-900/5',
    category: 'Development',
    shortDesc: 'Trigger automations on pull requests, issues, and deployments instantly.',
    fullDesc: 'Deeply integrate your CI/CD and development pipelines. Automate issue tracking, sync pull requests with project management tools, and trigger deployments based on repository events.',
    features: ['Webhook-based real-time events', 'Repository management', 'Gist synchronization', 'Organization-level access'],
    triggers: [
      { title: 'Pull Request Opened', desc: 'Triggers when a new PR is opened.' },
      { title: 'New Issue', desc: 'Triggers when an issue is created in a repository.' },
      { title: 'Push to Branch', desc: 'Triggers when code is pushed to a specific branch.' },
    ],
    actions: [
      { title: 'Create Issue', desc: 'Creates a new issue with custom labels and assignees.' },
      { title: 'Merge Pull Request', desc: 'Merges a PR if all checks have passed.' },
      { title: 'Create Release', desc: 'Drafts or publishes a new release tag.' },
    ],
    popularPairings: ['Slack', 'Linear', 'Discord']
  },
  {
    id: 'linear',
    name: 'Linear',
    icon: Layers,
    color: 'text-blue-400',
    bgGradient: 'from-blue-500/20 to-blue-900/5',
    category: 'Productivity',
    shortDesc: 'Sync tasks and project updates automatically as your engineering team works.',
    fullDesc: 'Streamline your product development by connecting Linear issues to your broader ecosystem. Automatically create issues from customer support tickets, update statuses based on code commits, and generate weekly reports.',
    features: ['Two-way issue sync', 'Cycle management', 'Roadmap view updates', 'Comment synchronization'],
    triggers: [
      { title: 'Issue Created', desc: 'Triggers when a new issue is added to a team.' },
      { title: 'Issue Status Changed', desc: 'Triggers when an issue moves to a different state (e.g. In Progress).' },
      { title: 'Comment Added', desc: 'Triggers when a new comment is posted on an issue.' },
    ],
    actions: [
      { title: 'Create Issue', desc: 'Creates a new issue in a specific team and project.' },
      { title: 'Update Issue', desc: 'Modifies properties of an existing issue.' },
      { title: 'Post Comment', desc: 'Adds a comment to an issue thread.' },
    ],
    popularPairings: ['GitHub', 'Slack', 'Intercom']
  },
  {
    id: 'figma',
    name: 'Figma',
    icon: Figma,
    color: 'text-pink-400',
    bgGradient: 'from-pink-500/20 to-pink-900/5',
    category: 'Design',
    shortDesc: 'Connect design files to project requirements automatically.',
    fullDesc: 'Keep design and development in sync. Trigger workflows when designs are ready for review, sync comments to Slack, or automatically generate tasks in Linear when components are updated.',
    features: ['Comment stream sync', 'File version history', 'Library updates', 'Team access control'],
    triggers: [
      { title: 'New File Comment', desc: 'Triggers when someone comments on a file.' },
      { title: 'Library Published', desc: 'Triggers when a library update is published.' },
    ],
    actions: [
      { title: 'Post Comment', desc: 'Adds a comment to a specific node in a file.' },
      { title: 'Get File Details', desc: 'Retrieves metadata about a specific design file.' },
    ],
    popularPairings: ['Slack', 'Linear', 'Trello']
  },
  {
    id: 'trello',
    name: 'Trello',
    icon: Trello,
    color: 'text-blue-500',
    bgGradient: 'from-blue-600/20 to-blue-900/5',
    category: 'Productivity',
    shortDesc: 'Create cards and manage boards from external triggers.',
    fullDesc: 'Automate your Kanban boards. Create cards from emails, move cards based on due dates, or sync Trello boards with other project management tools to ensure visibility across teams.',
    features: ['Board & List management', 'Checklist automation', 'Label synchronization', 'Attachment handling'],
    triggers: [
      { title: 'Card Created', desc: 'Triggers when a new card is added to a board.' },
      { title: 'Card Moved', desc: 'Triggers when a card is dragged to a different list.' },
    ],
    actions: [
      { title: 'Create Card', desc: 'Adds a new card to a specified list.' },
      { title: 'Add Checklist', desc: 'Adds a checklist to an existing card.' },
      { title: 'Archive Card', desc: 'Moves a card to the archive.' },
    ],
    popularPairings: ['Gmail', 'Slack', 'Google Sheets']
  },
  {
    id: 'gmail',
    name: 'Gmail',
    icon: Mail,
    color: 'text-red-500',
    bgGradient: 'from-red-500/20 to-red-900/5',
    category: 'Communication',
    shortDesc: 'Automate email drafting and organizing based on rules.',
    fullDesc: 'Take control of your inbox. Automatically label emails, create drafts based on templates, or parse incoming email data to trigger complex workflows in other apps.',
    features: ['Email parsing', 'Label management', 'Draft creation', 'Attachment processing'],
    triggers: [
      { title: 'New Email', desc: 'Triggers when a new email arrives in the inbox.' },
      { title: 'New Email Matching Search', desc: 'Triggers only when email matches a specific query.' },
    ],
    actions: [
      { title: 'Send Email', desc: 'Sends an email from your authenticated account.' },
      { title: 'Create Draft', desc: 'Creates a draft email without sending it.' },
      { title: 'Add Label', desc: 'Apply a specific label to an email thread.' },
    ],
    popularPairings: ['Trello', 'Slack', 'OpenAI']
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    icon: Database,
    color: 'text-blue-300',
    bgGradient: 'from-blue-400/20 to-blue-900/5',
    category: 'Development',
    shortDesc: 'Read and write to your databases securely within workflows.',
    fullDesc: 'Directly interact with your production data. Trigger workflows on new row insertions, run complex SQL queries to fetch data for reports, or update records based on external events.',
    features: ['Secure connection tunneling', 'Custom SQL execution', 'Row-level triggers', 'Transaction support'],
    triggers: [
      { title: 'New Row', desc: 'Triggers when a new row is inserted into a table (via polling).' },
      { title: 'Custom Query Monitor', desc: 'Triggers when a custom query returns new results.' },
    ],
    actions: [
      { title: 'Insert Row', desc: 'Adds a new record to a table.' },
      { title: 'Update Row', desc: 'Updates existing records based on a key.' },
      { title: 'Run Custom SQL', desc: 'Executes a raw SQL statement.' },
    ],
    popularPairings: ['Stripe', 'Salesforce', 'Slack']
  },
  {
    id: 'intercom',
    name: 'Intercom',
    icon: MessageSquare,
    color: 'text-blue-400',
    bgGradient: 'from-blue-500/20 to-blue-900/5',
    category: 'CRM',
    shortDesc: 'Sync customer conversations and trigger support tickets.',
    fullDesc: 'Bridge the gap between support and product. Automatically capture feature requests from conversations, tag high-value users, and sync customer data between Intercom and your CRM.',
    features: ['User tagging', 'Conversation routing', 'Company data sync', 'Note management'],
    triggers: [
      { title: 'New Conversation', desc: 'Triggers when a user starts a new chat.' },
      { title: 'New User Created', desc: 'Triggers when a new lead is captured.' },
      { title: 'Tag Added', desc: 'Triggers when a specific tag is added to a user.' },
    ],
    actions: [
      { title: 'Create/Update User', desc: 'Updates user attributes in Intercom.' },
      { title: 'Send Message', desc: 'Sends an in-app or email message to a user.' },
      { title: 'Add Note', desc: 'Adds an internal note to a conversation.' },
    ],
    popularPairings: ['Linear', 'Slack', 'Salesforce']
  },
  {
    id: 'aws',
    name: 'AWS',
    icon: Cloud,
    color: 'text-yellow-500',
    bgGradient: 'from-yellow-500/20 to-yellow-900/5',
    category: 'Development',
    shortDesc: 'Manage EC2 instances, S3 buckets, and Lambda functions directly.',
    fullDesc: 'Orchestrate your cloud infrastructure. Trigger workflows on CloudWatch alarms, automate daily backups to S3, or invoke Lambda functions as steps in your business logic.',
    features: ['IAM Role authentication', 'Region-agnostic', 'Serverless invocation', 'Resource monitoring'],
    triggers: [
      { title: 'CloudWatch Alarm', desc: 'Triggers when a metric breaches a threshold.' },
      { title: 'S3 Object Created', desc: 'Triggers when a new file is uploaded to a bucket.' },
    ],
    actions: [
      { title: 'Invoke Lambda', desc: 'Triggers a specific AWS Lambda function.' },
      { title: 'Upload File to S3', desc: 'Uploads content to a specified bucket.' },
      { title: 'Start/Stop EC2', desc: 'Controls the power state of an instance.' },
    ],
    popularPairings: ['Datadog', 'Slack', 'PagerDuty']
  }
];

const IntegrationsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIntegrationId, setSelectedIntegrationId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Communication', 'Development', 'Design', 'Productivity', 'CRM'];

  // Filter Logic
  const filteredIntegrations = integrationsData.filter(item => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Selected Integration Data
  const selectedIntegration = integrationsData.find(i => i.id === selectedIntegrationId);

  // --- DETAIL VIEW RENDERER ---
  if (selectedIntegration) {
    return (
      <div className="pt-32 pb-20 min-h-screen bg-black">
        <div className="container mx-auto px-6 md:px-12 max-w-6xl">
           
           {/* Breadcrumbs / Back */}
           <button 
             onClick={() => setSelectedIntegrationId(null)}
             className="flex items-center gap-2 text-zinc-500 hover:text-white mb-8 group transition-colors"
           >
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center group-hover:bg-white/10">
                <ChevronLeft className="w-4 h-4" />
              </div>
              <span className="text-sm font-medium">Back to Library</span>
           </button>

           {/* Header Card */}
           <div className={`relative rounded-3xl border border-white/10 bg-gradient-to-br ${selectedIntegration.bgGradient} p-8 md:p-12 overflow-hidden mb-12`}>
              <div className="absolute inset-0 bg-[#0A0A0A] opacity-90"></div>
              
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
                 {/* Icon */}
                 <div className="w-24 h-24 rounded-3xl bg-[#111] border border-white/10 flex items-center justify-center shadow-2xl">
                    <selectedIntegration.icon className={`w-12 h-12 ${selectedIntegration.color}`} strokeWidth={1.5} />
                 </div>
                 
                 {/* Title & Meta */}
                 <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                       <h1 className="text-3xl md:text-5xl font-semibold text-white tracking-tight">{selectedIntegration.name}</h1>
                       <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-400">
                          {selectedIntegration.category}
                       </span>
                    </div>
                    <p className="text-zinc-400 text-lg max-w-2xl leading-relaxed mb-6">
                       {selectedIntegration.shortDesc}
                    </p>
                    <div className="flex flex-wrap gap-4">
                       <button className="px-6 py-3 rounded-full bg-green-600 hover:bg-green-500 text-white font-medium transition-all shadow-lg shadow-green-900/20">
                          Connect {selectedIntegration.name}
                       </button>
                       <button className="px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-all flex items-center gap-2">
                          <ExternalLink className="w-4 h-4" /> Documentation
                       </button>
                    </div>
                 </div>
              </div>
           </div>

           {/* Two Column Content */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              
              {/* Main Content (Left) */}
              <div className="lg:col-span-2 space-y-12">
                 
                 {/* About */}
                 <section>
                    <h2 className="text-xl font-medium text-white mb-4">About this integration</h2>
                    <p className="text-zinc-400 leading-relaxed text-base">
                       {selectedIntegration.fullDesc}
                    </p>
                 </section>

                 {/* Features */}
                 <section>
                    <h2 className="text-xl font-medium text-white mb-6">Key Capabilities</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       {selectedIntegration.features.map((feature, i) => (
                          <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#0C0C0C] border border-white/5">
                             <div className="mt-0.5 w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3 text-green-500" strokeWidth={3} />
                             </div>
                             <span className="text-sm text-zinc-300">{feature}</span>
                          </div>
                       ))}
                    </div>
                 </section>

                 {/* Triggers & Actions List */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Triggers */}
                    <div>
                       <div className="flex items-center gap-2 mb-6">
                          <div className="p-1.5 rounded bg-yellow-500/10 text-yellow-500">
                             <Zap className="w-4 h-4" />
                          </div>
                          <h2 className="text-lg font-medium text-white">Triggers</h2>
                       </div>
                       <div className="space-y-3">
                          {selectedIntegration.triggers.map((item, i) => (
                             <div key={i} className="group p-4 rounded-xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors">
                                <div className="text-sm font-medium text-white mb-1">{item.title}</div>
                                <div className="text-xs text-zinc-500">{item.desc}</div>
                             </div>
                          ))}
                       </div>
                    </div>

                    {/* Actions */}
                    <div>
                       <div className="flex items-center gap-2 mb-6">
                          <div className="p-1.5 rounded bg-blue-500/10 text-blue-500">
                             <Play className="w-4 h-4" />
                          </div>
                          <h2 className="text-lg font-medium text-white">Actions</h2>
                       </div>
                       <div className="space-y-3">
                          {selectedIntegration.actions.map((item, i) => (
                             <div key={i} className="group p-4 rounded-xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors">
                                <div className="text-sm font-medium text-white mb-1">{item.title}</div>
                                <div className="text-xs text-zinc-500">{item.desc}</div>
                             </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>

              {/* Sidebar (Right) */}
              <div className="space-y-8">
                 
                 {/* Status Card */}
                 <div className="p-6 rounded-2xl bg-[#0C0C0C] border border-white/5">
                    <h3 className="text-sm font-medium text-white mb-4 uppercase tracking-wider text-zinc-500">Connection Status</h3>
                    <div className="flex items-center gap-3 mb-4">
                       <div className="w-2 h-2 rounded-full bg-zinc-500"></div>
                       <span className="text-zinc-400 text-sm">Not Connected</span>
                    </div>
                    <div className="text-xs text-zinc-500 leading-relaxed mb-6">
                       You need to authenticate with {selectedIntegration.name} to use these features.
                    </div>
                    <button className="w-full py-2.5 rounded-lg border border-white/10 bg-white/5 text-sm font-medium text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                       <Lock className="w-3.5 h-3.5" /> Configure Credentials
                    </button>
                 </div>

                 {/* Popular Pairings */}
                 <div className="p-6 rounded-2xl bg-[#0C0C0C] border border-white/5">
                    <h3 className="text-sm font-medium text-white mb-4 uppercase tracking-wider text-zinc-500">Popular Pairings</h3>
                    <div className="flex flex-wrap gap-2">
                       {selectedIntegration.popularPairings.map((pairing) => (
                          <div key={pairing} className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/5 text-xs text-zinc-300 flex items-center gap-2">
                             <Plus className="w-3 h-3 text-zinc-500" /> {pairing}
                          </div>
                       ))}
                    </div>
                 </div>

                 {/* Help Box */}
                 <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10">
                    <div className="flex items-start gap-3">
                       <AlertCircle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                       <div>
                          <h4 className="text-sm font-medium text-blue-400 mb-1">Need help?</h4>
                          <p className="text-xs text-blue-400/70 leading-relaxed mb-3">
                             Check out our guide on how to set up {selectedIntegration.name} webhooks securely.
                          </p>
                          <a href="#" className="text-xs font-medium text-blue-400 hover:text-blue-300 underline">Read Guide</a>
                       </div>
                    </div>
                 </div>

              </div>
           </div>

        </div>
      </div>
    );
  }

  // --- MAIN LIST VIEW RENDERER ---
  return (
    <div className="pt-32 pb-20 min-h-screen">
      
      {/* --- Section 1: Hero & Search --- */}
      <section className="container mx-auto px-6 md:px-12 mb-20 text-center relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl mx-auto">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
              <span className="text-xs font-medium text-zinc-300">Integration Library</span>
           </div>
           <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-[1.1]">
             Connect Your <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Entire Ecosystem</span>
           </h1>
           <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
             Supercharge your workflows by connecting Autonity to the tools <br className="hidden md:block"/> you use every day. Over 100+ integrations available.
           </p>

           {/* Search Bar */}
           <div className="relative max-w-xl mx-auto group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              <div className="relative flex items-center bg-[#0A0A0A] border border-white/10 rounded-full px-6 py-4 shadow-2xl">
                 <Search className="w-5 h-5 text-zinc-500 mr-4" />
                 <input 
                   type="text" 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search for an app or service..." 
                   className="bg-transparent w-full text-white placeholder-zinc-500 focus:outline-none text-base"
                 />
                 <div className="hidden sm:flex text-xs text-zinc-600 font-mono border border-white/5 rounded px-2 py-1 ml-4">
                    CMD + K
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* --- Section 2: Categories --- */}
      <section className="container mx-auto px-6 md:px-12 mb-12">
         <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map((cat) => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeCategory === cat 
                    ? 'bg-white text-black border-white' 
                    : 'bg-[#0C0C0C] text-zinc-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
         </div>
      </section>

      {/* --- Section 3: Integrations Grid --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
         {filteredIntegrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredIntegrations.map((integration) => (
                  <IntegrationCard 
                    key={integration.id}
                    integration={integration}
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setSelectedIntegrationId(integration.id);
                    }}
                  />
                ))}
            </div>
         ) : (
             <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mx-auto mb-4">
                    <Search className="w-6 h-6 text-zinc-600" />
                </div>
                <h3 className="text-white font-medium text-lg mb-2">No integrations found</h3>
                <p className="text-zinc-500">Try adjusting your search or category filter.</p>
             </div>
         )}

         <div className="mt-16 text-center">
            <button className="text-zinc-400 hover:text-white text-sm font-medium flex items-center justify-center gap-2 mx-auto group">
               View all 100+ integrations <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
         </div>
      </section>

      {/* --- Section 4: Developer / API Callout --- */}
      <section className="container mx-auto px-6 md:px-12">
         <div className="rounded-[40px] bg-[#0A0A0A] border border-white/5 overflow-hidden relative">
            
            <div className="grid grid-cols-1 lg:grid-cols-2">
               
               {/* Left: Content */}
               <div className="p-10 md:p-20 flex flex-col justify-center relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center mb-8">
                     <Terminal className="w-6 h-6 text-green-500" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
                     Build Your Own <br/> Connections
                  </h2>
                  <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                     Don't see the tool you need? Our robust GraphQL API allows you to build custom integrations in minutes, not days.
                  </p>
                  <div className="flex flex-wrap gap-4">
                     <button className="px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors">
                        Read the Docs
                     </button>
                     <button className="px-6 py-3 rounded-full bg-transparent border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2">
                        <Code className="w-4 h-4" /> View Examples
                     </button>
                  </div>
               </div>

               {/* Right: Code Snippet Visual */}
               <div className="bg-[#050505] border-l border-white/5 p-8 md:p-12 font-mono text-sm relative overflow-hidden group">
                  {/* Glowing Effect */}
                  <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/5 blur-[80px] rounded-full pointer-events-none"></div>

                  <div className="flex gap-2 mb-6 opacity-50">
                     <div className="w-3 h-3 rounded-full bg-red-500"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>

                  <div className="space-y-1 text-zinc-400 leading-7">
                     <p><span className="text-purple-400">const</span> <span className="text-blue-400">integration</span> = <span className="text-purple-400">new</span> <span className="text-yellow-300">AutonitySDK</span>({'{'}</p>
                     <p className="pl-4">apiKey: <span className="text-green-400">process.env.API_KEY</span>,</p>
                     <p className="pl-4">environment: <span className="text-green-400">'production'</span></p>
                     <p>{'}'});</p>
                     <p className="h-4"></p>
                     <p><span className="text-zinc-500">// Register a new webhook listener</span></p>
                     <p><span className="text-purple-400">await</span> integration.<span className="text-blue-300">webhooks</span>.<span className="text-blue-300">create</span>({'{'}</p>
                     <p className="pl-4">source: <span className="text-green-400">'custom_service'</span>,</p>
                     <p className="pl-4">event: <span className="text-green-400">'data.sync'</span>,</p>
                     <p className="pl-4">handler: <span className="text-purple-400">async</span> (payload) ={'>'} {'{'}</p>
                     <p className="pl-8"><span className="text-zinc-500">/* Transform and pipe data */</span></p>
                     <p className="pl-8"><span className="text-purple-400">return</span> processData(payload);</p>
                     <p className="pl-4">{'}'}</p>
                     <p>{'}'});</p>
                  </div>

                  {/* Copy Button */}
                  <div className="absolute top-8 right-8 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer transition-colors">
                     <Shield className="w-4 h-4" />
                  </div>
               </div>
            </div>

         </div>
      </section>

    </div>
  );
};

// --- Sub Component: Integration Card ---

interface IntegrationCardProps {
  integration: Integration;
  onClick: () => void;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ integration, onClick }) => {
   const Icon = integration.icon;
   
   return (
      <button 
        onClick={onClick}
        className="group relative rounded-3xl bg-[#0C0C0C] border border-white/5 p-6 flex flex-col hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl text-left w-full"
      >
         
         {/* Top Row */}
         <div className="flex justify-between items-start mb-6 w-full">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/5 bg-zinc-900 group-hover:scale-105 transition-transform duration-300`}>
               <Icon className={`w-6 h-6 ${integration.color}`} strokeWidth={1.5} />
            </div>
         </div>

         {/* Content */}
         <div className="mb-6">
            <h3 className="text-lg font-medium text-white mb-1">{integration.name}</h3>
            <span className="text-xs text-zinc-500 mb-3 block">{integration.category}</span>
            <p className="text-sm text-zinc-400 leading-relaxed line-clamp-2">
               {integration.shortDesc}
            </p>
         </div>

         {/* Action Area */}
         <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between w-full">
            <span className="text-xs font-medium text-zinc-500 group-hover:text-white transition-colors">View details</span>
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-zinc-400 group-hover:bg-white group-hover:text-black transition-all">
               <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
            </div>
         </div>

      </button>
   );
}

export default IntegrationsPage;