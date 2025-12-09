import React from 'react';
import { Target, Users, Zap, Shield, Globe, Award, Linkedin, Twitter, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      
      {/* --- Section 1: About Hero --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32 text-center relative">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-green-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 max-w-5xl mx-auto">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
              <span className="text-xs font-medium text-zinc-300">Our Mission</span>
           </div>
           <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-white mb-8 leading-[1.1]">
             Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Nervous System</span> <br />
             for the Autonomous Enterprise.
           </h1>
           <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mx-auto">
             We believe that the future of work isn't about working harder—it's about designing systems that let you work smarter.
           </p>
        </div>
      </section>


      {/* --- Section 2: Stats Row --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-white/5 py-12">
           {[
             { label: 'Founded', value: '2022' },
             { label: 'Active Users', value: '10k+' },
             { label: 'Tasks Autom', value: '500M+' },
             { label: 'Global Regions', value: '35+' },
           ].map((stat, i) => (
             <div key={i} className="text-center group cursor-default">
                <div className="text-4xl md:text-5xl font-medium text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-sm font-mono text-zinc-500 uppercase tracking-wider">
                  {stat.label}
                </div>
             </div>
           ))}
        </div>
      </section>


      {/* --- Section 3: The Story / Values --- */}
      <section className="container mx-auto px-6 md:px-12 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
           
           {/* Text Content */}
           <div className="sticky top-32">
              <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">
                From a Simple Script <br/> to a Global Platform
              </h2>
              <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
                <p>
                  Autonity began as an internal tool to solve a simple problem: our engineering team was spending 40% of their time on repetitive deployment tasks.
                </p>
                <p>
                  What started as a command-line script quickly evolved into a visual framework. When we realized that non-technical teams were trying to use it, we knew we had stumbled upon something bigger.
                </p>
                <p>
                  Today, we are a team of 45 builders, designers, and dreamers distributed across 8 countries, united by a single obsession: removing friction from human creativity.
                </p>
              </div>
           </div>

           {/* Values Grid */}
           <div className="grid grid-cols-1 gap-6">
              
              <ValueCard 
                icon={Target}
                title="Precision Matters"
                desc="We don't guess. We measure, analyze, and optimize every millisecond of latency."
              />
              <ValueCard 
                icon={Users}
                title="Human Centric"
                desc="Automation should empower people, not replace them. We build for the user first."
              />
              <ValueCard 
                icon={Shield}
                title="Uncompromised Security"
                desc="Trust is our currency. We treat customer data with higher standards than our own."
              />
              <ValueCard 
                icon={Zap}
                title="Relentless Velocity"
                desc="We move fast so our customers can move faster. Speed is a feature."
              />

           </div>
        </div>
      </section>


      {/* --- Section 4: Team --- */}
      <section className="container mx-auto px-6 md:px-12 mb-20">
         <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-medium text-white mb-4">Meet the Builders</h2>
            <p className="text-zinc-400">The diverse minds behind the machine.</p>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <TeamCard key={i} member={member} />
            ))}
         </div>
      </section>

      {/* --- Section 5: Offices / Global --- */}
      <section className="container mx-auto px-6 md:px-12 relative">
         <div className="rounded-[48px] bg-[#0A0A0A] border border-white/5 p-8 md:p-24 text-center overflow-hidden relative">
            
            {/* Map Background (Abstract) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 800 400">
                   <circle cx="200" cy="150" r="2" fill="white" className="animate-ping" style={{animationDuration: '3s'}}/>
                   <circle cx="200" cy="150" r="4" fill="#22c55e" />
                   
                   <circle cx="500" cy="100" r="2" fill="white" className="animate-ping" style={{animationDuration: '4s'}}/>
                   <circle cx="500" cy="100" r="4" fill="#22c55e" />

                   <circle cx="600" cy="300" r="2" fill="white" className="animate-ping" style={{animationDuration: '2.5s'}}/>
                   <circle cx="600" cy="300" r="4" fill="#22c55e" />
                   
                   {/* Abstract Lines */}
                   <path d="M200 150 Q 350 50 500 100 T 600 300" fill="none" stroke="url(#lineGrad)" strokeWidth="1" strokeDasharray="4 4" />
                   <defs>
                      <linearGradient id="lineGrad">
                         <stop offset="0%" stopColor="rgba(34,197,94,0)" />
                         <stop offset="50%" stopColor="rgba(34,197,94,0.5)" />
                         <stop offset="100%" stopColor="rgba(34,197,94,0)" />
                      </linearGradient>
                   </defs>
                </svg>
            </div>

            <div className="relative z-10">
               <div className="w-16 h-16 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mx-auto mb-8">
                  <Globe className="w-7 h-7 text-white" strokeWidth={1.5} />
               </div>
               <h2 className="text-3xl md:text-4xl font-medium text-white mb-6">Built Globally</h2>
               <p className="text-zinc-400 max-w-lg mx-auto mb-10">
                  Headquartered in San Francisco with hubs in London, Tokyo, and New York.
               </p>
               <div className="flex flex-wrap justify-center gap-4">
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">San Francisco</span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">London</span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">Tokyo</span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">New York</span>
                  <span className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-zinc-300">Berlin</span>
               </div>
            </div>
         </div>
      </section>

    </div>
  );
};

// --- Sub Components ---

const ValueCard: React.FC<{ icon: any, title: string, desc: string }> = ({ icon: Icon, title, desc }) => (
  <div className="flex gap-5 p-6 rounded-2xl bg-[#0C0C0C] border border-white/5 hover:border-white/10 transition-colors group">
     <div className="shrink-0">
        <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
           <Icon className="w-5 h-5 text-green-500" />
        </div>
     </div>
     <div>
        <h3 className="text-lg font-medium text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{desc}</p>
     </div>
  </div>
);

const TeamCard: React.FC<{ member: any }> = ({ member }) => (
  <div className="group relative rounded-2xl overflow-hidden bg-[#0C0C0C] border border-white/5 hover:border-green-500/20 transition-all duration-300">
     <div className="aspect-[4/5] relative overflow-hidden bg-zinc-800">
        <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0" />
        
        {/* Social Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
           <div className="flex gap-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <a href="#" className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
                 <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-green-500 hover:text-white transition-colors">
                 <Twitter className="w-4 h-4" />
              </a>
           </div>
        </div>
     </div>
     <div className="p-5">
        <h3 className="text-white font-medium text-lg">{member.name}</h3>
        <p className="text-zinc-500 text-sm">{member.role}</p>
     </div>
  </div>
);

const teamMembers = [
  {
    name: "Elena Rostova",
    role: "Co-Founder & CEO",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80"
  },
  {
    name: "David Chen",
    role: "CTO",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=500&q=80"
  },
  {
    name: "Sarah Miller",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=500&q=80"
  },
  {
    name: "James Wilson",
    role: "Lead Architect",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=500&q=80"
  }
];

export default AboutPage;