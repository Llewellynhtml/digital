import React from "react";
import SectionWrapper from "./SectionWrapper";
import SmartImage from "./SmartImage";
import { Gift, Check, Sparkles } from "lucide-react";

interface BonusCardProps {
  number: number;
  title: string;
  description: string;
  localPath: string;
  driveId: string;
  fallbackText: string;
  value: string;
}

const BonusCard: React.FC<BonusCardProps> = ({ 
  number,
  title, 
  description, 
  localPath, 
  driveId, 
  fallbackText, 
  value
}) => {
  
  const images = [
    localPath,
    `https://drive.google.com/thumbnail?id=${driveId}&sz=w600`,
    `https://placehold.co/300x400/ffffff/3d4447/png?text=${encodeURIComponent(fallbackText)}`
  ];

  return (
    <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-12 transform transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-cyan/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>

      {/* Ribbon Badge */}
      <div className="absolute top-0 left-0 bg-brand-red text-white font-heading font-black px-6 py-3 rounded-br-2xl z-20 shadow-md flex items-center gap-2">
        <Gift className="w-5 h-5" />
        <span>FAST ACTION BONUS #{number}</span>
      </div>

      <div className="flex flex-col md:flex-row p-8 md:p-12 gap-8 md:gap-12 items-center relative z-10">
        
        {/* Product Image Side */}
        <div className="w-full md:w-1/3 flex justify-center relative perspective-1000">
             {/* Glow behind image */}
             <div className="absolute inset-0 bg-brand-yellow/30 blur-2xl rounded-full transform scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             
             <div className="relative transform rotate-[-3deg] group-hover:rotate-0 transition-transform duration-500 ease-out origin-bottom w-full max-w-[280px]">
                <div className="rounded-lg shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] border-4 border-white bg-white overflow-hidden">
                    <SmartImage 
                        srcs={images}
                        alt={`Bonus: ${fallbackText}`}
                        containerClassName="w-full aspect-[3/4]"
                        className="object-cover w-full h-full"
                    />
                </div>
             </div>
        </div>

        {/* Content Side */}
        <div className="w-full md:w-2/3 text-left">
           <h3 className="font-heading text-3xl md:text-4xl font-black text-brand-dark mb-3 leading-tight">
             {title}
           </h3>
           
           <div className="flex flex-wrap items-center gap-3 mb-6 font-heading">
              <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded font-bold text-sm uppercase tracking-wide">
                 Real World Value
              </span>
              <span className="text-2xl font-bold text-gray-400 line-through decoration-red-500/50 decoration-2">
                 ${value}
              </span>
              <span className="text-2xl font-black text-brand-green flex items-center gap-1 animate-pulse">
                 YOURS FREE!
              </span>
           </div>

           <div className="w-12 h-1 bg-brand-orange mb-6"></div>

           <p className="font-sans text-lg text-gray-700 leading-relaxed">
             {description}
           </p>

           <div className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-dark opacity-60">
              <Check className="w-4 h-4 text-green-500" /> Instant Download
              <span className="mx-1">•</span>
              <Check className="w-4 h-4 text-green-500" /> Printable PDF
           </div>
        </div>

      </div>
    </div>
  );
};

const Bonuses: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white py-16 md:py-24 relative overflow-hidden">
      
      {/* Section Header */}
      <div className="bg-brand-red text-white py-4 transform -skew-y-1 mb-16 shadow-lg relative z-10">
         <SectionWrapper>
            <div className="transform skew-y-1 text-center">
               <h2 className="font-heading text-3xl md:text-5xl font-black uppercase tracking-tight drop-shadow-md">
                  Get These Fast Action Bonuses <br/>
                  <span className="text-brand-yellow">For Taking Action Now!</span>
               </h2>
               <p className="mt-2 text-white/90 font-sans font-bold text-lg">
                  Total Value: <span className="underline decoration-white/50">$191.00</span> • Yours FREE When You Order Today
               </p>
            </div>
         </SectionWrapper>
      </div>

      <SectionWrapper maxWidth="max-w-5xl">
        <BonusCard
          number={1}
          title="The Masterclass Checklist"
          localPath="/images/digital_product_masterclass_checklist.png"
          driveId="1I7EfMUyKDAteFtAn7sc9uGZ7O-aDvc6Z"
          fallbackText="Checklist"
          value="47.00"
          description="You get this handy printable checklist for Digital Product Masterclass. After you read the main guide you can use this checklist to recap and remind you of all the important points. It breaks down the entire strategy into bite-sized actionable steps."
        />

        <BonusCard
          number={2}
          title="Resource Cheat Sheet"
          localPath="/images/digital_product_masterclass_resources.png"
          driveId="1c06JjGqbJ0eH6-K7fASo1NRmPIYzVCXH"
          fallbackText="Resources"
          value="67.00"
          description="You also get access to this super cool resource cheat sheet. You get a document rolodex of all the sites and links you will need that are mentioned from the main guide. Use this to easily access relevant sites like top blogs, forums, tools, and services without searching for hours."
        />

        <BonusCard
          number={3}
          title="Visual Mind Map"
          localPath="/images/digital_product_masterclass_mindmap.png"
          driveId="1T-ltRqp2-R1na__uXG99ov_ZwrUgy5gN"
          fallbackText="Mind Map"
          value="77.00"
          description="Gain instant visual clarity for your product creation empire! Use this mind map to show you the blueprint for creating digital products that sell. Visual learners love handy little mind maps like this to see the 'Big Picture' at a glance."
        />

        {/* Final Urgency Note */}
        <div className="mt-12 text-center bg-brand-yellow/10 border-2 border-brand-yellow p-6 rounded-xl max-w-3xl mx-auto">
            <div className="flex justify-center mb-2">
                <Sparkles className="text-brand-yellow w-8 h-8" fill="currentColor" />
            </div>
            <p className="font-sans text-gray-800 text-lg">
                <strong>Important:</strong> These bonuses are available for a limited time. We reserve the right to remove them at any time without notice. Secure your copy now to guarantee you get the complete package!
            </p>
        </div>

      </SectionWrapper>
    </div>
  );
};

export default Bonuses;