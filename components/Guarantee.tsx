import React from 'react';
import SectionWrapper from './SectionWrapper';
import { ShieldCheck, Award, Star } from 'lucide-react';

const GuaranteeBadge = () => (
  <div className="relative w-72 h-72 flex items-center justify-center select-none transform hover:scale-105 transition-transform duration-300 cursor-default">
    {/* Style for custom shimmer animation */}
    <style>{`
      @keyframes shimmer-slide {
        0% { transform: translateX(-150%) skewX(-15deg); }
        50%, 100% { transform: translateX(150%) skewX(-15deg); }
      }
      .animate-shimmer {
        animation: shimmer-slide 3s infinite;
      }
    `}</style>

    {/* Back Glow */}
    <div className="absolute inset-0 bg-brand-yellow/20 rounded-full blur-3xl animate-pulse"></div>

    {/* Ribbon Tails (Back) */}
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-12 flex justify-between px-2 opacity-80">
       <div className="w-8 h-12 bg-red-800 transform -skew-y-12 origin-top-right rounded-sm"></div>
       <div className="w-8 h-12 bg-red-800 transform skew-y-12 origin-top-left rounded-sm"></div>
    </div>

    {/* Main Seal Container */}
    <div className="relative w-60 h-60 z-10">
      
      {/* Outer Metallic Rim */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-300 via-yellow-600 to-yellow-800 shadow-2xl flex items-center justify-center">
         
         {/* Inner Bevel */}
         <div className="absolute inset-1 rounded-full bg-gradient-to-br from-yellow-100 to-yellow-500"></div>
         
         {/* Main Face */}
         <div className="absolute inset-[6px] rounded-full bg-white flex flex-col items-center justify-center text-center shadow-inner overflow-hidden">
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:8px_8px]"></div>
            
            {/* Dashed Border */}
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-yellow-600/20"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center">
                <div className="flex gap-1 mb-0.5">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 -mt-1" />
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                </div>
                
                <div className="font-heading font-black text-7xl text-brand-red leading-[0.85] tracking-tighter drop-shadow-sm mt-1">
                    30
                </div>
                
                <div className="font-heading font-black text-2xl text-brand-dark uppercase tracking-[0.2em]">
                    Days
                </div>

                <div className="w-32 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-3"></div>

                <div className="flex flex-col items-center leading-tight">
                    <span className="font-bold text-gray-800 text-sm uppercase tracking-wider">Money Back</span>
                    <span className="font-black text-yellow-600 text-xs uppercase tracking-[0.25em]">Guarantee</span>
                </div>
            </div>

            {/* Glass Shine */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 w-full h-full animate-shimmer pointer-events-none"></div>
         </div>
      </div>
    </div>

    {/* Front Ribbon */}
    <div className="absolute bottom-8 z-20">
        <div className="relative bg-brand-red text-white font-bold text-sm py-2 px-10 shadow-[0_4px_10px_rgba(0,0,0,0.3)] uppercase tracking-widest transform -rotate-2 border-t border-white/20">
            <span className="drop-shadow-md">100% Risk Free</span>
            
            {/* Ribbon Folds/Triangles for 3D effect */}
            <div className="absolute top-0 -left-1.5 w-2 h-full bg-red-900 origin-right skew-y-[40deg] -z-10 brightness-75"></div>
            <div className="absolute top-0 -right-1.5 w-2 h-full bg-red-900 origin-left skew-y-[-40deg] -z-10 brightness-75"></div>
        </div>
    </div>
  </div>
);

const Guarantee: React.FC = () => {
  return (
    <div className="bg-brand-dark py-12 md:py-16 text-brand-bg relative overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
         <ShieldCheck size={400} />
      </div>
      <SectionWrapper>
        <h2 className="text-center font-heading text-4xl md:text-5xl mb-12">
          Your <strong className="border-b-4 border-brand-orange">30-Day</strong> Iron Clad <br/> Money-Back Guarantee!
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 items-center bg-white/5 p-8 rounded-xl border border-white/10 backdrop-blur-sm">
          <div className="md:w-2/3 font-sans text-lg md:text-xl space-y-4">
             <p>Invest in Digital Product Masterclass today and all the risk is on us.</p>
             <p>Put the course & system through its paces for <u>30 days</u> on our dime.</p>
             <p>If you have a question or need help, support is just one click away.</p>
             <p>In the unlikely event, you’re not thrilled, we INSIST you let us know.</p>
             <p>If we can’t help you, we’ll refund every penny of your purchase, no questions asked.</p>
             <p className="font-bold text-brand-orange text-2xl pt-2">YES! You’re covered from A-Z.</p>
          </div>
          <div className="md:w-1/3 flex justify-center py-6 md:py-0">
             <GuaranteeBadge />
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Guarantee;