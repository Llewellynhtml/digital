import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Sparkles, Banknote, Laptop, CheckCircle2, TrendingUp } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <div className="bg-brand-orange py-16 md:py-24 text-white relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
         <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-white rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] bg-brand-yellow rounded-full blur-[80px]"></div>
      </div>

      <SectionWrapper>
        <div className="text-center max-w-5xl mx-auto relative z-10">
          
          {/* Main Headline */}
          <h2 className="font-heading text-4xl md:text-6xl font-black leading-tight mb-6 drop-shadow-md">
            Do You Want <br className="md:hidden"/>
            <span className="relative inline-block px-4 py-1 mt-2 md:mt-0 transform -rotate-1">
                <span className="absolute inset-0 bg-brand-dark transform skew-x-[-10deg] rounded-sm shadow-lg"></span>
                <span className="relative text-brand-yellow">Financial Freedom</span>
            </span>
            <br/> And Success?
          </h2>
          
          <div className="mb-16">
             <h3 className="font-heading text-xl md:text-3xl font-medium inline-block border-b-4 border-white/30 pb-2">
               Learning How To Sell Digital Products Could Be Your Answer!
             </h3>
          </div>
          
          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 mb-16 items-center">
             
             {/* Left Column: The Quote / Mindset */}
             <div className="relative group">
                <div className="absolute inset-0 bg-brand-dark rounded-2xl transform rotate-3 transition-transform group-hover:rotate-6 opacity-40"></div>
                <div className="bg-white text-brand-dark p-8 rounded-2xl shadow-xl relative transform transition-transform group-hover:-translate-y-2">
                   <Laptop className="w-12 h-12 text-brand-orange mb-4 mx-auto md:mx-0" />
                   <p className="font-serif text-xl md:text-2xl italic text-gray-700 leading-relaxed mb-4">
                     "Having products online, in niches that are proven to sell like hotcakes, generating you passive income 24/7, 365 days a year is the true laptop lifestyle"
                   </p>
                   <div className="h-1 w-20 bg-brand-orange/30 rounded-full mx-auto md:mx-0"></div>
                </div>
             </div>

             {/* Right Column: Key Benefits Stack */}
             <div className="space-y-6 text-left">
                <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl text-brand-yellow mb-1">The Ultimate Skill</h4>
                        <p className="font-sans text-lg opacity-90">Mastering how to create and sell digital products online is the <strong className="border-b border-white">BEST</strong> skill you can learn.</p>
                    </div>
                </div>

                <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                        <Banknote className="w-6 h-6 text-green-300" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl text-brand-yellow mb-1">Unlimited Earning Potential</h4>
                        <p className="font-sans text-lg opacity-90">You can literally write your own paycheck when you learn the <strong className="underline decoration-wavy">secrets</strong> of product creation.</p>
                    </div>
                </div>

                <div className="flex gap-4 items-start">
                    <div className="bg-white/20 p-2 rounded-lg mt-1 flex-shrink-0">
                        <TrendingUp className="w-6 h-6 text-blue-200" />
                    </div>
                    <div>
                        <h4 className="font-bold text-xl text-brand-yellow mb-1">High Profit Margins</h4>
                        <p className="font-sans text-lg opacity-90">Creating profitable digital products in HOT niches can make you <strong className="bg-white/20 px-1 rounded">A LOT</strong> of money!</p>
                    </div>
                </div>
             </div>
          </div>

          {/* Visualization / Imagination Box */}
          <div className="relative">
             <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-indigo-900 rounded-3xl transform -rotate-1 opacity-90 shadow-2xl"></div>
             <div className="relative bg-brand-dark rounded-3xl p-8 md:p-12 overflow-hidden border border-white/10">
                {/* Decoration */}
                <Sparkles className="absolute top-4 right-4 text-white/10 w-32 h-32 rotate-12" />
                
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-left">
                    <div className="flex-shrink-0 border-4 border-white/20 rounded-full p-1">
                        <div className="bg-gradient-to-br from-brand-yellow to-brand-orange p-4 rounded-full">
                           <Sparkles className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <div>
                        <p className="font-heading font-black text-white/50 text-sm uppercase tracking-[0.3em] mb-2">The Vision</p>
                        <p className="font-sans text-xl md:text-2xl leading-relaxed text-gray-100">
                            <strong>Imagine</strong> being able to finally run a successful online business from the comfort of your own home. Imagine quitting your day job and making enough money to afford a comfortable and <em className="text-brand-yellow font-serif">luxury</em> lifestyle.
                        </p>
                    </div>
                </div>
             </div>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
};

export default Solution;