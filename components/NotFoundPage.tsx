import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

interface NotFoundPageProps {
   onGoHome: () => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ onGoHome }) => {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden pt-20">
      
      {/* Background Starfield */}
      <div className="absolute inset-0 pointer-events-none">
         {Array.from({ length: 40 }).map((_, i) => (
            <div 
               key={i}
               className="absolute bg-white rounded-full animate-twinkle"
               style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: Math.random() > 0.5 ? '2px' : '1px',
                  height: Math.random() > 0.5 ? '2px' : '1px',
                  opacity: Math.random() * 0.5 + 0.1,
                  animationDelay: `${Math.random() * 5}s`
               }}
            ></div>
         ))}
      </div>

      {/* Planet / Horizon Effect */}
      <div className="absolute bottom-[-50vh] left-1/2 -translate-x-1/2 w-[150vw] aspect-square rounded-[100%] bg-black shadow-[0_-50px_150px_-20px_rgba(34,197,94,0.15)] border-t border-white/5 pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
         
         <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono tracking-wider">
            ERROR 404
         </div>

         <h1 className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 tracking-tighter mb-8">
            LOST
         </h1>

         <p className="text-xl text-zinc-400 max-w-md mx-auto mb-12 leading-relaxed">
            The page you are looking for has drifted into the void. It might have been moved or deleted.
         </p>

         <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
               onClick={onGoHome}
               className="px-8 py-3.5 rounded-full bg-white text-black font-medium hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
               <Home className="w-4 h-4" /> Return Home
            </button>
            <button 
               onClick={() => window.history.back()}
               className="px-8 py-3.5 rounded-full bg-zinc-900 border border-white/10 text-white font-medium hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
            >
               <ArrowLeft className="w-4 h-4" /> Go Back
            </button>
         </div>

      </div>

    </div>
  );
};

export default NotFoundPage;