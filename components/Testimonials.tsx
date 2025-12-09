import React from 'react';
import { Activity, Zap, Command, Aperture, Layers, Triangle, Hexagon, Circle } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Jordan Lee",
      role: "Project Manager",
      company: "AlphaWave",
      icon: Activity,
      quote: "Fast, flexible, and genuinely smart.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Alyssa Green",
      role: "Head of Marketing",
      company: "Lightspeed",
      icon: Aperture,
      quote: "Clean, intuitive, and ridiculously fast.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Devin Koh",
      role: "Engineering Lead",
      company: "Clandestine",
      icon: Command,
      quote: "One of the best tools we've ever used.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Ellie Chen",
      role: "Product Manager",
      company: "Visionwork",
      icon: Layers,
      quote: "It fits right into how we work.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Marcus Reid",
      role: "CTO",
      company: "Boltshift",
      icon: Zap,
      quote: "Transformative for our entire workflow.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Sarah Jenkins",
      role: "Ops Director",
      company: "Leapyear",
      icon: Triangle,
      quote: "Finally, automation that makes sense.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Alex Rivera",
      role: "Design Lead",
      company: "PixelSet",
      icon: Circle,
      quote: "The future of work is finally here.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&h=200&q=80"
    },
    {
      name: "Casey Smith",
      role: "Founder",
      company: "TechFlow",
      icon: Hexagon,
      quote: "Simple yet incredibly powerful.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80"
    }
  ];

  // Split testimonials into two rows
  const firstRow = testimonials.slice(0, 4);
  const secondRow = testimonials.slice(4);

  return (
    <section className="bg-black py-20 md:py-28 relative z-20 overflow-hidden">
      <div className="container mx-auto px-4 mb-16">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 max-w-6xl mx-auto">
          <div className="max-w-xl">
             <h2 className="text-4xl md:text-5xl font-medium text-white tracking-tight leading-[1.1]">
               Quick Takes That Capture <br />
               the Real Impact
             </h2>
          </div>
          <div className="max-w-md">
             <p className="text-lg text-zinc-400 leading-relaxed">
               No fluff, just quick feedback from people who’ve actually used it to move faster and do more.
             </p>
          </div>
        </div>

      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex flex-col gap-6">
        
        {/* Gradient Masks */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        {/* Row 1: Moves Left */}
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]">
           {[...firstRow, ...firstRow, ...firstRow].map((item, index) => (
             <TestimonialCard key={`row1-${index}`} item={item} />
           ))}
        </div>

        {/* Row 2: Moves Right (Reverse) */}
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]" style={{ animationDirection: 'reverse' }}>
           {[...secondRow, ...secondRow, ...secondRow].map((item, index) => (
             <TestimonialCard key={`row2-${index}`} item={item} />
           ))}
        </div>

      </div>
    </section>
  );
};

// Extracted Card Component for consistency
const TestimonialCard: React.FC<{ item: any }> = ({ item }) => (
  <div className="w-[450px] h-[180px] bg-[#0C0C0C] border border-white/5 rounded-[24px] p-6 flex items-start gap-5 shrink-0 hover:border-white/10 transition-colors duration-300 group">
    
    {/* Avatar Image */}
    <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden bg-zinc-800 shrink-0">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0" 
        />
    </div>

    {/* Content */}
    <div className="flex flex-col h-full justify-between py-0.5">
        <div>
          {/* Company Header */}
          <div className="flex items-center gap-2 mb-2">
            <item.icon className="w-3.5 h-3.5 text-zinc-500" />
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">{item.company}</span>
          </div>
          
          {/* Quote */}
          <p className="text-[17px] font-medium text-zinc-200 leading-snug">
            "{item.quote}"
          </p>
        </div>

        {/* Name & Role */}
        <div>
          <p className="text-xs text-zinc-500">
              <span className="text-zinc-400 font-medium">{item.name}</span>, {item.role}
          </p>
        </div>
    </div>
  </div>
);

export default Testimonials;