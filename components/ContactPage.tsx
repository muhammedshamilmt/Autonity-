import React from 'react';
import { Mail, MessageSquare, MapPin, ArrowRight, Github, Twitter, Linkedin, Send } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-black relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- Header --- */}
        <div className="max-w-4xl mx-auto text-center mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
              <span className="text-xs font-medium text-zinc-300">Contact Us</span>
           </div>
           <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-6 leading-[1.05]">
             Let's Start a <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">Conversation</span>
           </h1>
           <p className="text-xl text-zinc-400 mb-12 leading-relaxed max-w-2xl mx-auto">
             Whether you have a question about pricing, integrations, or just want to say hello, our team is ready to answer all your questions.
           </p>
        </div>

        {/* --- Main Content Split --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-32">
           
           {/* Left: Contact Info & Cards */}
           <div className="space-y-6">
              
              {/* Card 1: Sales */}
              <div className="rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 flex flex-col hover:border-white/10 transition-colors group">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6">
                    <MessageSquare className="w-6 h-6 text-white" strokeWidth={1.5} />
                 </div>
                 <h3 className="text-xl font-medium text-white mb-2">Chat with Sales</h3>
                 <p className="text-zinc-400 text-sm mb-6">
                    Interested in our Enterprise plan? Let's talk about your custom requirements.
                 </p>
                 <a href="mailto:sales@autonity.com" className="text-green-400 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                    sales@autonity.com <ArrowRight className="w-4 h-4" />
                 </a>
              </div>

              {/* Card 2: Support */}
              <div className="rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 flex flex-col hover:border-white/10 transition-colors group">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6">
                    <Mail className="w-6 h-6 text-white" strokeWidth={1.5} />
                 </div>
                 <h3 className="text-xl font-medium text-white mb-2">Technical Support</h3>
                 <p className="text-zinc-400 text-sm mb-6">
                    Already a customer? Get help with your workflows, API integrations, or account.
                 </p>
                 <a href="mailto:support@autonity.com" className="text-green-400 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                    support@autonity.com <ArrowRight className="w-4 h-4" />
                 </a>
              </div>

              {/* Card 3: Office */}
              <div className="rounded-3xl bg-[#0C0C0C] border border-white/5 p-8 flex flex-col hover:border-white/10 transition-colors">
                 <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mb-6">
                    <MapPin className="w-6 h-6 text-white" strokeWidth={1.5} />
                 </div>
                 <h3 className="text-xl font-medium text-white mb-2">Visit our HQ</h3>
                 <p className="text-zinc-400 text-sm mb-2">
                    548 Market St, Suite 12345<br/>
                    San Francisco, CA 94104
                 </p>
                 <a href="#" className="text-zinc-500 text-xs hover:text-white transition-colors underline">View on Google Maps</a>
              </div>

           </div>

           {/* Right: Form */}
           <div className="rounded-[40px] bg-[#0A0A0A] border border-white/5 p-8 md:p-12 relative overflow-hidden">
              {/* Decor */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 blur-[80px] rounded-full pointer-events-none"></div>

              <h2 className="text-2xl font-medium text-white mb-8 relative z-10">Send us a message</h2>
              
              <form className="space-y-6 relative z-10">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">First Name</label>
                       <input type="text" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 transition-colors" placeholder="Jane" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Last Name</label>
                       <input type="text" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 transition-colors" placeholder="Doe" />
                    </div>
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Email</label>
                    <input type="email" className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 transition-colors" placeholder="jane@company.com" />
                 </div>

                 <div className="space-y-2">
                    <label className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Message</label>
                    <textarea rows={4} className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 transition-colors resize-none" placeholder="How can we help you?"></textarea>
                 </div>

                 <button type="button" className="w-full py-4 rounded-xl bg-green-600 hover:bg-green-500 text-white font-medium transition-all shadow-lg shadow-green-900/20 flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" /> Send Message
                 </button>

                 <p className="text-xs text-zinc-600 text-center pt-4">
                    By contacting us, you agree to our <a href="#" className="underline hover:text-zinc-400">Terms of Service</a> and <a href="#" className="underline hover:text-zinc-400">Privacy Policy</a>.
                 </p>
              </form>
           </div>
        </div>

        {/* --- Socials --- */}
        <div className="max-w-4xl mx-auto text-center border-t border-white/5 pt-20">
           <h3 className="text-lg font-medium text-white mb-8">Follow our journey</h3>
           <div className="flex justify-center gap-6">
              <SocialButton icon={Github} label="GitHub" />
              <SocialButton icon={Twitter} label="Twitter" />
              <SocialButton icon={Linkedin} label="LinkedIn" />
           </div>
        </div>

      </div>
    </div>
  );
};

const SocialButton = ({ icon: Icon, label }: { icon: any, label: string }) => (
  <button className="flex items-center gap-3 px-6 py-3 rounded-full bg-[#0C0C0C] border border-white/5 hover:bg-white/5 transition-all group">
     <Icon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
     <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">{label}</span>
  </button>
);

export default ContactPage;