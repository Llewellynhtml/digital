import React from 'react';
import SectionWrapper from './SectionWrapper';
import CTAButton from './CTAButton';
import { Check, Plus } from 'lucide-react';

const Pricing: React.FC = () => {
  // Value Breakdown
  // Bonus Total: $191 (47 + 67 + 77)
  // Main Product Value: $106
  // Total Value: $297
  
  return (
    <div className="bg-brand-dark py-16 md:py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
         <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-brand-orange rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-brand-green rounded-full blur-[100px]"></div>
      </div>

      <SectionWrapper maxWidth="max-w-4xl">
        <div className="text-center mb-12 relative z-10">
            <h2 className="font-heading text-3xl md:text-5xl font-black text-white mb-4">
                Let's Recap Everything You're Getting Today
            </h2>
            <p className="text-xl text-gray-300 font-sans">
                Join hundreds of successful students and start your journey now.
            </p>
        </div>

        {/* The Stack Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white/10 relative z-10 transform hover:scale-[1.01] transition-transform duration-500">
            
            {/* Header */}
            <div className="bg-gray-100 p-6 border-b border-gray-200 text-center">
                <span className="text-gray-500 font-bold tracking-widest uppercase text-sm">Official Offer Breakdown</span>
            </div>

            <div className="p-6 md:p-10 space-y-4">
                {/* Stack Item 1 */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-dashed border-gray-200 pb-4 gap-2">
                    <div className="flex items-start gap-3">
                        <div className="bg-brand-green/10 p-1 rounded-full mt-1">
                            <Check className="w-5 h-5 text-brand-green stroke-[3px]" />
                        </div>
                        <span className="font-heading font-bold text-xl md:text-2xl text-brand-dark">
                            Digital Product Masterclass System
                        </span>
                    </div>
                    <span className="font-bold text-xl text-brand-red decoration-red-200 line-through md:text-right w-full md:w-auto pl-10 md:pl-0">
                        $106.00
                    </span>
                </div>

                {/* Stack Item 2 */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-dashed border-gray-200 pb-4 gap-2">
                    <div className="flex items-start gap-3">
                        <div className="bg-brand-green/10 p-1 rounded-full mt-1">
                            <Check className="w-5 h-5 text-brand-green stroke-[3px]" />
                        </div>
                        <span className="font-heading font-bold text-lg md:text-xl text-gray-700">
                            Bonus #1: The Masterclass Checklist
                        </span>
                    </div>
                    <span className="font-bold text-lg text-brand-red decoration-red-200 line-through md:text-right w-full md:w-auto pl-10 md:pl-0">
                        $47.00
                    </span>
                </div>

                {/* Stack Item 3 */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-dashed border-gray-200 pb-4 gap-2">
                    <div className="flex items-start gap-3">
                        <div className="bg-brand-green/10 p-1 rounded-full mt-1">
                            <Check className="w-5 h-5 text-brand-green stroke-[3px]" />
                        </div>
                        <span className="font-heading font-bold text-lg md:text-xl text-gray-700">
                            Bonus #2: Resource Cheat Sheet
                        </span>
                    </div>
                    <span className="font-bold text-lg text-brand-red decoration-red-200 line-through md:text-right w-full md:w-auto pl-10 md:pl-0">
                        $67.00
                    </span>
                </div>

                {/* Stack Item 4 */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b-2 border-gray-800 pb-6 gap-2">
                    <div className="flex items-start gap-3">
                        <div className="bg-brand-green/10 p-1 rounded-full mt-1">
                            <Check className="w-5 h-5 text-brand-green stroke-[3px]" />
                        </div>
                        <span className="font-heading font-bold text-lg md:text-xl text-gray-700">
                            Bonus #3: Visual Mind Map
                        </span>
                    </div>
                    <span className="font-bold text-lg text-brand-red decoration-red-200 line-through md:text-right w-full md:w-auto pl-10 md:pl-0">
                        $77.00
                    </span>
                </div>

                {/* Totals */}
                <div className="flex justify-between items-center py-4 px-2">
                    <span className="font-heading font-black text-2xl md:text-3xl text-brand-dark">Total Value</span>
                    <span className="font-heading font-black text-2xl md:text-3xl text-brand-dark">$297.00</span>
                </div>

                {/* Pricing Reveal */}
                <div className="bg-gray-50 rounded-2xl p-6 md:p-8 text-center border border-gray-200 mt-6">
                    <p className="font-sans text-lg text-gray-500 mb-2 font-bold">Regular Price: <span className="line-through">$47.00</span></p>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 mb-6">
                        <span className="font-heading font-black text-6xl md:text-8xl text-green-600 drop-shadow-sm tracking-tighter">
                            $13
                        </span>
                        <div className="text-left">
                            <span className="block bg-brand-yellow text-brand-dark text-xs font-bold px-2 py-1 rounded mb-1 uppercase tracking-wide">Today Only</span>
                            <span className="block font-bold text-gray-800 text-lg leading-tight">One-Time Payment</span>
                            <span className="block text-gray-500 text-sm">Instant Access</span>
                        </div>
                    </div>
                    
                    <CTAButton href="https://llewellyn12.gumroad.com/l/yztbna" className="mb-2" />
                    
                    <p className="text-xs text-gray-400 mt-4">
                        * VAT may apply based on your location. Secured by Gumroad.
                    </p>
                </div>

            </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Pricing;