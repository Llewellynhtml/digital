import React from 'react';
import SectionWrapper from './SectionWrapper';
import CTAButton from './CTAButton';
import { Check, ShieldCheck, Download, Mail, ArrowDown } from 'lucide-react';

const Pricing: React.FC = () => {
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
                Everything You Need To Build<br/>Your 6-Figure Empire
            </h2>
            <p className="text-xl text-gray-300 font-sans max-w-2xl mx-auto">
                Stop overthinking. Start building. The complete system + all bonuses are ready for instant download below.
            </p>
        </div>

        {/* The Stack Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white/10 relative z-10 transform hover:scale-[1.005] transition-transform duration-500">
            
            {/* Header */}
            <div className="bg-gray-100 p-4 border-b border-gray-200 text-center flex items-center justify-center gap-2">
                 <ShieldCheck className="w-4 h-4 text-gray-500" />
                <span className="text-gray-500 font-bold tracking-widest uppercase text-xs">Secure Order Summary</span>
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

                {/* Pricing Reveal Section */}
                <div className="bg-gray-50 rounded-2xl p-6 md:p-8 text-center border border-gray-200 mt-6 relative overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-brand-yellow text-brand-dark text-xs font-bold px-4 py-1 rounded-b-lg uppercase tracking-wide shadow-sm border border-yellow-400 border-t-0">
                        Today Only: Save 95%
                    </div>

                    <div className="flex flex-col items-center justify-center mb-8 mt-4">
                        <p className="text-gray-500 font-medium text-lg mb-1">Regular Price: <span className="line-through text-red-400 decoration-red-400">$47.00</span></p>
                        <div className="flex items-baseline gap-2">
                           <span className="font-heading font-black text-7xl md:text-8xl text-brand-green tracking-tighter drop-shadow-sm">$13</span>
                           <span className="text-gray-500 font-bold">/ one-time</span>
                        </div>
                        <p className="text-gray-400 text-sm mt-2">No hidden fees. Lifetime updates included.</p>
                    </div>
                    
                    <CTAButton 
                        href="https://llewellyn12.gumroad.com/l/yztbna" 
                        text="Get Instant Access"
                        footerText="Secure checkout • Immediate access after payment"
                        className="mb-2 w-full" 
                    />
                    
                </div>

            </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Pricing;