import React from 'react';
import SectionWrapper from './SectionWrapper';
import SmartImage from './SmartImage';
import { Star, Lock, Zap, MousePointerClick, TrendingUp, Layout } from 'lucide-react';

const Features: React.FC = () => {
  // Image Sources
  const bookImages = [
    "https://drive.google.com/thumbnail?id=1ydOQ1V4RDcPs4X5ytUP9DUvZIbUDjHhs&sz=w800",
    "https://placehold.co/500x600/3d4447/e88b35/png?text=Course+Content"
  ];

  const modules = [
    {
      title: "The 'Lazy' Profit Model",
      description: "Discover why digital products are the ultimate lifestyle business. Forget shipping, inventory, or customer support nightmares.",
      icon: <Layout className="w-6 h-6 text-purple-500" />,
      badge: "Foundation"
    },
    {
      title: "The 'Infinite Idea' Generator",
      description: "How to find 10 profitable niches in under 30 minutes. You'll never stare at a blank screen wondering 'what should I sell?' again.",
      icon: <Zap className="w-6 h-6 text-brand-yellow" />,
      badge: "Strategy"
    },
    {
      title: "The 24-Hour Launch Blueprint",
      description: "My exact 'speed-to-market' process. Go from raw idea to 'Ready-To-Sell' product in a single afternoon, even if you're a total beginner.",
      icon: <MousePointerClick className="w-6 h-6 text-brand-red" />,
      badge: "Action"
    },
    {
      title: "The 'Silent Salesman' Technique",
      description: "Copy my simple copywriting framework that turns cold visitors into happy buyers without you ever speaking to a soul.",
      icon: <Lock className="w-6 h-6 text-blue-500" />,
      badge: "Sales"
    },
     {
      title: "Traffic On Tap (For Free)",
      description: "Where to find thousands of hungry buyers who are already looking for what you have. No paid ads. No social media following required.",
      icon: <TrendingUp className="w-6 h-6 text-green-500" />,
      badge: "Traffic"
    }
  ];

  return (
    <div className="bg-gray-50 py-16 md:py-24 relative overflow-hidden border-t border-gray-100">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
            <div className="absolute top-[10%] left-[-5%] w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[10%] right-[-5%] w-96 h-96 bg-brand-green/10 rounded-full blur-3xl"></div>
        </div>

        <SectionWrapper>
            <div className="text-center mb-16 relative z-10">
                <h2 className="font-heading text-3xl md:text-5xl font-black text-brand-dark mb-6 leading-tight">
                    Inside The <span className="text-brand-orange border-b-4 border-brand-yellow inline-block">Profit System</span>
                </h2>
                <p className="font-sans text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    This isn't just a "course". It's a complete toolkit designed to take you from 
                    <span className="font-bold text-brand-red bg-red-50 px-2 rounded mx-1">Zero Idea</span> to 
                    <span className="font-bold text-green-600 bg-green-50 px-2 rounded mx-1">First Sale</span> 
                    in record time.
                </p>
            </div>

            <div className="flex flex-col-reverse lg:flex-row gap-12 items-start relative z-10">
                
                {/* Modules List (Transformation) */}
                <div className="w-full lg:w-7/12 space-y-4">
                    {modules.map((module, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-brand-orange/30 hover:-translate-y-1 transition-all duration-300 group">
                            <div className="flex items-start gap-5">
                                <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                                    {module.icon}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                                        <h3 className="font-heading font-bold text-xl text-gray-900 group-hover:text-brand-orange transition-colors">
                                            {module.title}
                                        </h3>
                                        <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 text-gray-500 px-2 py-0.5 rounded border border-gray-200">
                                            {module.badge}
                                        </span>
                                    </div>
                                    <p className="font-sans text-gray-600 leading-relaxed text-base md:text-lg">
                                        {module.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    <div className="mt-6 p-5 bg-gradient-to-r from-brand-yellow/10 to-transparent border-l-4 border-brand-yellow rounded-r-xl flex items-start gap-4">
                        <div className="bg-brand-yellow p-1.5 rounded-full text-brand-dark mt-0.5">
                            <Star className="w-5 h-5 fill-current" />
                        </div>
                        <p className="text-gray-800 font-medium text-lg italic">
                            "I specifically designed this system to be 'copy & paste' simple. If you can follow a cooking recipe, you can build this business."
                        </p>
                    </div>
                </div>

                {/* Visual Representation */}
                <div className="w-full lg:w-5/12 sticky top-8">
                     <div className="relative group perspective-1000">
                        {/* Shadow/Backing Layers */}
                        <div className="absolute inset-0 bg-brand-dark rounded-3xl transform rotate-3 scale-[0.98] transition-transform group-hover:rotate-6 opacity-20"></div>
                        <div className="absolute inset-0 bg-brand-orange rounded-3xl transform -rotate-2 scale-[0.98] transition-transform group-hover:-rotate-3 opacity-30"></div>
                        
                        {/* Main Card */}
                        <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-white transform transition-transform duration-500 hover:scale-[1.01]">
                            <SmartImage 
                                srcs={bookImages}
                                alt="Digital Product Masterclass Manual"
                                containerClassName="w-full aspect-[4/5]"
                                className="object-cover"
                            />
                            
                            {/* Overlay Badge */}
                            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-brand-dark/95 via-brand-dark/80 to-transparent p-8 pt-32 text-white">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="bg-brand-green text-white text-xs font-bold px-2 py-1 rounded animate-pulse">INSTANT ACCESS</span>
                                    <span className="text-gray-300 text-xs font-bold uppercase tracking-widest">PDF Format</span>
                                </div>
                                <h4 className="font-heading font-black text-2xl md:text-3xl leading-none mb-2">The Complete Blueprint</h4>
                                <p className="text-gray-300 text-sm">100+ Pages of Pure Value</p>
                            </div>
                        </div>
                     </div>
                </div>
            </div>
        </SectionWrapper>
    </div>
  );
};

export default Features;