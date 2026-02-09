import React from 'react';
import SectionWrapper from './SectionWrapper';
import SmartImage from './SmartImage';
import { BookOpen, Zap, Target, Award, Brain, Globe, Key, ArrowRight } from 'lucide-react';

const Features: React.FC = () => {
  // Image Sources
  const bookImages = [
    "https://drive.google.com/thumbnail?id=1ydOQ1V4RDcPs4X5ytUP9DUvZIbUDjHhs&sz=w800",
    "https://placehold.co/500x600/3d4447/e88b35/png?text=Course+Content"
  ];

  const featuresList = [
    {
      icon: <Globe className="w-5 h-5 text-blue-500" />,
      text: <span>Why digital products are the <strong className="text-brand-dark border-b-2 border-brand-yellow">#1 Business Model</strong> globally.</span>
    },
    {
      icon: <Target className="w-5 h-5 text-red-500" />,
      text: <span>How <strong>solving simple problems</strong> unlocks massive profits.</span>
    },
    {
      icon: <Award className="w-5 h-5 text-brand-orange" />,
      text: <span>Build a <strong>6-Figure Brand</strong> using USP secrets.</span>
    },
    {
      icon: <Zap className="w-5 h-5 text-brand-yellow" />,
      text: <span><strong>24-Hour Creation Method:</strong> Idea to "Ready-to-Sell" in one day.</span>
    },
    {
      icon: <Key className="w-5 h-5 text-purple-500" />,
      text: <span>The <strong>PST Strategy</strong>: The secret sauce of top sellers.</span>
    },
    {
      icon: <Brain className="w-5 h-5 text-pink-500" />,
      text: <span><strong>Elite Mindset:</strong> Rewire your brain for online success.</span>
    }
  ];

  return (
    <div className="bg-white py-12 relative overflow-hidden border-t border-gray-100">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

      <SectionWrapper>
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 md:p-10 relative z-10">
          <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center">
            
            {/* Image Column - Compact & Stylish */}
            <div className="md:w-5/12 relative group flex justify-center">
                <div className="relative w-full max-w-[300px]">
                    <div className="absolute inset-0 bg-brand-dark rounded-xl transform rotate-3 transition-transform group-hover:rotate-6 opacity-90"></div>
                    <div className="relative rounded-xl overflow-hidden border-2 border-gray-200 shadow-lg bg-gray-100">
                        <SmartImage 
                            srcs={bookImages}
                            alt="Digital Product Masterclass Book"
                            containerClassName="w-full aspect-[4/5]"
                            className="object-cover transform transition-transform duration-500 hover:scale-105"
                        />
                    </div>
                    {/* Floating Badge */}
                    <div className="absolute -bottom-4 -right-4 bg-brand-green text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-1 animate-bounce">
                        <BookOpen size={14} /> <span>PDF Guide</span>
                    </div>
                </div>
            </div>

            {/* Content Column */}
            <div className="md:w-7/12 w-full">
                <div className="mb-6 text-center md:text-left">
                    <h2 className="font-heading text-2xl md:text-4xl font-black text-brand-dark mb-2">
                        What's Inside The Guide?
                    </h2>
                    <p className="font-sans text-gray-500 text-lg">
                        Everything you need to go from <span className="line-through decoration-red-400 opacity-60">Zero</span> to <span className="text-brand-green font-bold">Hero</span>.
                    </p>
                </div>

                <div className="grid gap-3">
                    {featuresList.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group/item">
                            <div className="bg-white shadow-sm border border-gray-100 p-2 rounded-full flex-shrink-0 group-hover/item:scale-110 transition-transform">
                                {feature.icon}
                            </div>
                            <p className="font-sans text-gray-700 text-base md:text-lg leading-tight">
                                {feature.text}
                            </p>
                        </div>
                    ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-100 text-center md:text-left">
                    <p className="text-brand-orange font-bold text-sm uppercase tracking-widest flex items-center justify-center md:justify-start gap-2 group cursor-pointer hover:text-brand-dark transition-colors">
                        And Much More <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </p>
                </div>
            </div>

          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Features;