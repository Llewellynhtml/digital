import React from 'react';
import SectionWrapper from './SectionWrapper';
import { User, MapPin } from 'lucide-react';

const Story: React.FC = () => {
  return (
    <div className="bg-white py-12 md:py-20">
      <SectionWrapper maxWidth="max-w-3xl">
        <div className="font-sans text-gray-700 text-lg md:text-xl leading-8 md:leading-9 space-y-8">
          
          {/* Letter Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-sm mb-10">
             <div className="bg-gray-200 p-3 rounded-full hidden sm:block">
                <User className="w-8 h-8 text-gray-500" />
             </div>
             <div>
                <p className="font-bold text-gray-900 text-lg flex items-center gap-2">
                    <span className="sm:hidden"><User className="w-5 h-5 inline mr-1"/></span>
                    From the desk of: <span className="text-brand-orange font-heading">Alex Developer</span>
                </p>
                <p className="text-gray-500 text-sm font-medium flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4 text-gray-400" /> San Francisco, CA
                </p>
             </div>
          </div>
          
          <p>
            Millions of people all around the world, go to google and search <span className="bg-yellow-100 px-2 py-0.5 rounded font-semibold italic text-gray-900 border-b-2 border-yellow-300">"how to make money online"</span>
          </p>
          
          <p className="font-medium text-gray-800">I know I have when I first started.</p>
          
          <p>
            You start to go down a deep <strong className="text-brand-red text-2xl font-black align-middle">rabbit hole</strong> of hundreds of methods and ways people are making full-time livings from the power of the web.
          </p>
          
          <div className="border-l-4 border-brand-orange pl-6 py-2 my-6 bg-gray-50 rounded-r-lg">
            <p className="italic text-gray-600 font-serif text-xl">
              "Who do you trust? Who do you believe? What path should you follow?"
            </p>
            <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mt-3">
              — Questions going around your head
            </p>
          </div>
          
          <p>
            You make the plunge to buy a product on a certain method.
          </p>
          
          <p>
            2 months later you have made <strong className="text-red-600 text-3xl font-black align-bottom">$0</strong> and you have actually <span className="bg-red-50 text-red-800 px-1 font-bold border-b border-red-200">spent more money</span> than you have made.
          </p>
          
          <p>
            The <strong>truth</strong> is there are many many methods to make money online. I have tried a lot of them and failed to make anything.
          </p>
          
          <div className="py-6 my-4 border-t border-b border-gray-100">
             <h3 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 text-center leading-tight">
                One method however <span className="text-green-600 underline decoration-green-300 decoration-4 underline-offset-4">WORKED!</span>
             </h3>
             <p className="text-center text-gray-600 mt-4 text-base md:text-lg">Not only worked but started to make me a significant amount of money.</p>
          </div>
          
          <p>
            Only when I did this method did everything online start to feel <strong className="text-brand-dark">real</strong>.
          </p>
          
          <p>
            I can hands down say that this method of "making money" was the <strong>gamechanger</strong> for me, the one thing that when I did it got me <strong className="bg-brand-orange text-white px-2 uppercase transform -rotate-1 inline-block shadow-sm rounded-sm">REAL</strong> results!
          </p>
          
          <div className="bg-brand-dark text-white p-8 md:p-10 rounded-2xl shadow-2xl my-10 transform hover:scale-[1.02] transition-transform duration-300 text-center relative overflow-hidden group border-4 border-gray-200">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-orange/20 rounded-full blur-2xl -ml-16 -mb-16"></div>
            
            <p className="relative z-10 text-base md:text-lg text-gray-300 font-bold uppercase tracking-[0.2em] mb-4">That method was</p>
            <p className="relative z-10 font-heading text-3xl md:text-5xl font-black text-brand-yellow drop-shadow-lg leading-tight">
                Digital Product Creation!
            </p>
          </div>

          <p>
            The <strong className="text-brand-red font-black">TRUTH</strong> is most of the product creation methods today are either outdated or simply don't work as effectively anymore.
          </p>

          <p>
            You need to discover what works <strong className="bg-yellow-100 border-b-4 border-brand-yellow px-1">TODAY</strong>, and the fundamentals that seem to be forgotten are the same strategies that still work!
          </p>

          <p>
            Stop chasing money-making methods that are based on fads, which is here today and gone tomorrow. Stop wasting your time and money on methods that simply don't produce you <strong>results.</strong>
          </p>

          <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-xl border-2 border-green-100 my-10 text-center shadow-md relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wide border border-green-200">Good News</div>
            <p className="font-heading font-bold text-xl md:text-2xl text-green-800 mb-2">YOU’RE in the right place!</p>
            <p className="font-heading font-black text-2xl md:text-4xl text-brand-dark mt-2">Digital Product Masterclass is exactly what you <span className="relative inline-block text-brand-orange">
                NEED!
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-orange opacity-40" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                </svg>
            </span></p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Story;