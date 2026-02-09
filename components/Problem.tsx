import React from 'react';
import SectionWrapper from './SectionWrapper';
import { XCircle, AlertCircle, HelpCircle, Clock } from 'lucide-react';

const Problem: React.FC = () => {
  const problems = [
    {
      icon: <HelpCircle className="w-10 h-10 text-brand-red" />,
      title: "The 'Imposter Syndrome' Paralysis",
      description: "You stare at a blank screen wondering, 'Who would actually buy from me?' You feel like you need a PhD or 10 years of experience just to create a product. So you do nothing."
    },
    {
      icon: <AlertCircle className="w-10 h-10 text-brand-orange" />,
      title: "Drowning In 'Shiny Objects'",
      description: "One week it's dropshipping, the next it's crypto. You're jumping from method to method, collecting information but never getting actual RESULTS. You're busy, but broke."
    },
    {
      icon: <XCircle className="w-10 h-10 text-red-600" />,
      title: "The Tech Nightmare",
      description: "Funnels? Ads? Email automations? It feels like you need to be a software engineer just to sell a $10 PDF. The complexity stops you dead in your tracks before you even start."
    },
    {
      icon: <Clock className="w-10 h-10 text-gray-700" />,
      title: "Trading Time For Peanuts",
      description: "You want freedom, but you're working harder than ever. You dread the Sunday night anxiety, knowing you're about to trade another 40 hours of your life for a paycheck that barely covers the bills."
    }
  ];

  return (
    <div className="bg-brand-bg py-16 md:py-24 relative overflow-hidden">
      <SectionWrapper>
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-block bg-red-100 text-brand-red px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4 border border-red-200">
            The Reality Check
          </div>
          <h2 className="font-heading text-3xl md:text-5xl font-black text-brand-dark leading-tight">
            Does It Feel Like Everyone Is Making Money Online... <span className="text-brand-red decoration-4 decoration-red-300 underline underline-offset-4">Except You?</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 font-sans max-w-2xl mx-auto leading-relaxed">
            If you’ve been trying to crack the code but feel like you’re hitting a brick wall, you are not alone. Does this sound like your current reality?
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {problems.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:border-brand-red/30 transition-all duration-300 hover:shadow-xl group relative overflow-hidden transform hover:-translate-y-1">
               {/* Hover Accent */}
               <div className="absolute top-0 left-0 w-1 h-full bg-brand-red opacity-0 group-hover:opacity-100 transition-opacity"></div>
               
               <div className="mb-6 bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center border border-gray-100 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  {p.icon}
               </div>
               
               <h3 className="font-heading font-bold text-2xl text-gray-900 mb-3 group-hover:text-brand-red transition-colors">
                 {p.title}
               </h3>
               
               <p className="font-sans text-gray-600 text-lg leading-relaxed">
                 {p.description}
               </p>
            </div>
          ))}
        </div>

        {/* The Consequence / Bridge */}
        <div className="mt-16 bg-brand-dark rounded-2xl p-8 md:p-10 text-center max-w-3xl mx-auto shadow-2xl relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
            
            <div className="relative z-10">
                <p className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
                  Here is the brutal truth...
                </p>
                <p className="font-sans text-lg md:text-xl text-gray-300 leading-relaxed mb-2">
                  It’s not your fault. The "Gurus" complicate this on purpose.
                </p>
                <div className="w-16 h-1 bg-brand-orange mx-auto my-6"></div>
                <p className="font-sans text-lg md:text-xl font-medium text-white">
                   But if you don't fix this today, <span className="text-brand-red font-bold underline decoration-brand-red/50">where will you be in 6 months?</span>
                </p>
            </div>
        </div>

      </SectionWrapper>
    </div>
  );
};

export default Problem;