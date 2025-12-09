import React from 'react';
import { Zap, ArrowLeft, Mail, Lock, User } from 'lucide-react';

interface SignupPageProps {
  onNavigate: (page: any) => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-hidden">
      
      {/* --- Background Effects --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-900/10 via-black to-black pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* Stars */}
      <div className="absolute inset-0 z-0 pointer-events-none">
         {Array.from({ length: 30 }).map((_, i) => (
            <div 
               key={i}
               className="absolute bg-white rounded-full animate-twinkle"
               style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: Math.random() > 0.5 ? '2px' : '1px',
                  height: Math.random() > 0.5 ? '2px' : '1px',
                  opacity: Math.random() * 0.5 + 0.1,
                  animationDelay: `${Math.random() * 4}s`
               }}
            ></div>
         ))}
      </div>

      {/* --- Navigation --- */}
      <div className="absolute top-6 left-6 md:left-12 z-20">
         <button 
           onClick={() => onNavigate('home')}
           className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium px-4 py-2 rounded-full hover:bg-white/5"
         >
            <ArrowLeft className="w-4 h-4" /> Back to Home
         </button>
      </div>

      {/* --- Main Content --- */}
      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
         
         <div className="w-full max-w-md">
            
            {/* Header */}
            <div className="text-center mb-10">
               <div className="w-12 h-12 bg-zinc-900 rounded-2xl border border-white/10 flex items-center justify-center mx-auto mb-6 shadow-xl relative group">
                  <div className="absolute inset-0 bg-green-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Zap className="w-6 h-6 text-green-500 fill-green-500 relative z-10" />
               </div>
               <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">Create an account</h1>
               <p className="text-zinc-400 text-sm">Start building your automation workflows today</p>
            </div>

            {/* Card */}
            <div className="bg-[#0C0C0C]/80 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
               
               {/* Social Login */}
               <div className="grid grid-cols-2 gap-4 mb-8">
                  <button className="flex items-center justify-center gap-2 bg-[#151515] hover:bg-[#1a1a1a] border border-white/5 hover:border-white/10 rounded-xl py-3 transition-all group">
                     <div className="w-5 h-5">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                           <defs>
                              <radialGradient id="g_prefix__b" cx="1.479" cy="12.788" fx="1.479" fy="12.788" r="9.655" gradientTransform="matrix(.8032 0 0 1.0842 2.459 -.293)" gradientUnits="userSpaceOnUse"><stop offset=".368" stopColor="#ffcf09"/><stop offset=".718" stopColor="#ffcf09" stopOpacity=".7"/><stop offset="1" stopColor="#ffcf09" stopOpacity="0"/></radialGradient>
                              <radialGradient id="g_prefix__c" cx="14.295" cy="23.291" fx="14.295" fy="23.291" r="11.878" gradientTransform="matrix(1.3272 0 0 1.0073 -3.434 -.672)" gradientUnits="userSpaceOnUse"><stop offset=".383" stopColor="#34a853"/><stop offset=".706" stopColor="#34a853" stopOpacity=".7"/><stop offset="1" stopColor="#34a853" stopOpacity="0"/></radialGradient>
                              <linearGradient id="g_prefix__d" x1="23.558" y1="6.286" x2="12.148" y2="20.299" gradientUnits="userSpaceOnUse"><stop offset=".671" stopColor="#4285f4"/><stop offset=".885" stopColor="#4285f4" stopOpacity="0"/></linearGradient>
                              <clipPath id="g_prefix__a"><path d="M22.36 10H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53h-.013l.013-.01c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09c.87-2.6 3.3-4.53 6.16-4.53 1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07 1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93v.01C3.99 20.53 7.7 23 12 23c2.97 0 5.46-.98 7.28-2.66 2.08-1.92 3.28-4.74 3.28-8.09 0-.78-.07-1.53-.2-2.25z" fill="none"/></clipPath>
                           </defs>
                           <path d="M22.36 10H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53h-.013l.013-.01c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09c.87-2.6 3.3-4.53 6.16-4.53 1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07 1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93v.01C3.99 20.53 7.7 23 12 23c2.97 0 5.46-.98 7.28-2.66 2.08-1.92 3.28-4.74 3.28-8.09 0-.78-.07-1.53-.2-2.25z" fill="#fc4c53"/>
                           <g clipPath="url(#g_prefix__a)">
                              <ellipse cx="3.646" cy="13.572" rx="7.755" ry="10.469" fill="url(#g_prefix__b)"/>
                              <ellipse cx="15.538" cy="22.789" rx="15.765" ry="11.965" transform="rotate(-7.12 15.539 22.789)" fill="url(#g_prefix__c)"/>
                              <path fill="url(#g_prefix__d)" d="M11.105 8.28l.491 5.596.623 3.747 7.362 6.848 8.607-15.897-17.083-.294z"/>
                           </g>
                        </svg>
                     </div>
                  </button>
                  <button className="flex items-center justify-center gap-2 bg-[#151515] hover:bg-[#1a1a1a] border border-white/5 hover:border-white/10 rounded-xl py-3 transition-all group">
                     <div className="w-5 h-5">
                        <svg xmlns="http://www.w3.org/2000/svg" shapeRendering="geometricPrecision" textRendering="geometricPrecision" imageRendering="optimizeQuality" fillRule="evenodd" clipRule="evenodd" viewBox="0 0 512 499.368">
                           <path fill="#fff" fillRule="nonzero" d="M256.003 0C114.555 0 0 114.555 0 256.003c0 113.286 73.28 208.961 175.038 242.865 12.796 2.247 17.586-5.433 17.586-12.153 0-6.077-.309-26.225-.309-47.686-64.313 11.844-80.941-15.674-86.058-30.055-2.896-7.37-15.359-30.1-26.269-36.177-8.948-4.808-21.752-16.652-.31-16.961 20.168-.309 34.574 18.564 39.382 26.244 23.038 38.732 59.839 27.828 74.555 21.101 2.227-16.627 8.947-27.828 16.318-34.239-56.968-6.386-116.467-28.471-116.467-126.399 0-27.827 9.907-50.866 26.225-68.787-2.562-6.41-11.51-32.655 2.562-67.853 0 0 21.436-6.72 70.409 26.244 20.483-5.767 42.227-8.638 63.998-8.638 21.751 0 43.52 2.896 63.997 8.638 48.973-33.279 70.39-26.244 70.39-26.244 14.09 35.192 5.117 61.443 2.562 67.853 16.318 17.921 26.244 40.625 26.244 68.787 0 98.237-59.84 119.988-116.801 126.399 9.282 8.014 17.277 23.373 17.277 47.371 0 34.238-.309 61.751-.309 70.389 0 6.721 4.808 14.735 17.586 12.179C438.739 464.964 512 368.955 512 256.003 512 114.555 397.445 0 256.003 0z"/>
                        </svg>
                     </div>
                  </button>
               </div>

               {/* Divider */}
               <div className="relative mb-8">
                  <div className="absolute inset-0 flex items-center">
                     <div className="w-full border-t border-white/5"></div>
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                     <span className="bg-[#0C0C0C] px-3 text-zinc-500 font-medium tracking-wide">Or continue with email</span>
                  </div>
               </div>

               {/* Form */}
               <form className="space-y-4">
                  <div>
                     <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1">Full Name</label>
                     <div className="relative">
                        <input 
                           type="text" 
                           className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 pl-11 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all" 
                           placeholder="John Doe" 
                        />
                        <User className="w-4 h-4 text-zinc-600 absolute left-4 top-3.5" />
                     </div>
                  </div>

                  <div>
                     <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1">Email Address</label>
                     <div className="relative">
                        <input 
                           type="email" 
                           className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 pl-11 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all" 
                           placeholder="name@company.com" 
                        />
                        <Mail className="w-4 h-4 text-zinc-600 absolute left-4 top-3.5" />
                     </div>
                  </div>

                  <div>
                     <label className="block text-xs font-medium text-zinc-400 mb-1.5 ml-1">Password</label>
                     <div className="relative">
                        <input 
                           type="password" 
                           className="w-full bg-[#111] border border-white/10 rounded-xl px-4 py-3 pl-11 text-white placeholder-zinc-600 focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all" 
                           placeholder="••••••••" 
                        />
                        <Lock className="w-4 h-4 text-zinc-600 absolute left-4 top-3.5" />
                     </div>
                     <p className="text-[10px] text-zinc-500 mt-1.5 ml-1">Must be at least 8 characters.</p>
                  </div>

                  <button 
                     type="button" 
                     className="w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-500 text-white font-medium transition-all shadow-lg shadow-green-900/20 mt-2"
                  >
                     Create Account
                  </button>
               </form>

            </div>

            {/* Footer */}
            <p className="text-center text-zinc-500 text-sm mt-8">
               Already have an account?{' '}
               <button 
                  onClick={() => onNavigate('login')} 
                  className="text-white font-medium hover:text-green-400 transition-colors"
               >
                  Sign in
               </button>
            </p>

         </div>
      </div>

    </div>
  );
};

export default SignupPage;